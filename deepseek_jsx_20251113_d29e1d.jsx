import React, { useState, useEffect } from 'react'
import Questionnaire from './components/Questionnaire'
import TreatmentPlan from './components/TreatmentPlan'
import { loadKnowledgeBase } from './utils/questionEngine'
import './styles/App.css'

function App() {
  const [currentQuestion, setCurrentQuestion] = useState(null)
  const [answers, setAnswers] = useState({})
  const [treatmentPlan, setTreatmentPlan] = useState(null)
  const [knowledgeBase, setKnowledgeBase] = useState(null)
  const [sessionLog, setSessionLog] = useState([])

  useEffect(() => {
    const kb = loadKnowledgeBase()
    setKnowledgeBase(kb)
    setCurrentQuestion(kb.questionnaire[0])
  }, [])

  const handleAnswer = (questionId, answer) => {
    const newAnswers = {
      ...answers,
      [questionId]: answer
    }
    
    setAnswers(newAnswers)
    
    // Логирование ответа
    const logEntry = {
      timestamp: new Date().toISOString(),
      questionId,
      answer,
      sessionState: { ...newAnswers }
    }
    setSessionLog(prev => [...prev, logEntry])

    // Определение следующего вопроса
    const nextQuestion = findNextQuestion(questionId, answer, knowledgeBase)
    
    if (nextQuestion === 'end') {
      generateTreatmentPlan(newAnswers, knowledgeBase)
    } else {
      setCurrentQuestion(nextQuestion)
    }
  }

  const findNextQuestion = (currentQuestionId, answer, kb) => {
    const currentQ = kb.questionnaire.find(q => q.id === currentQuestionId)
    
    if (currentQ.next_conditions) {
      for (let condition of currentQ.next_conditions) {
        if (evalCondition(condition.condition, answer, answers)) {
          return kb.questionnaire.find(q => q.id === condition.next_question)
        }
      }
    }
    
    if (currentQ.next_question) {
      return kb.questionnaire.find(q => q.id === currentQ.next_question)
    }
    
    return 'end'
  }

  const evalCondition = (condition, currentAnswer, allAnswers) => {
    // Простая реализация оценки условий
    const context = {
      answer: currentAnswer,
      ...allAnswers
    }
    
    try {
      // Заменяем переменные в условии на значения из контекста
      let evaluatedCondition = condition
      for (const [key, value] of Object.entries(context)) {
        evaluatedCondition = evaluatedCondition.replace(
          new RegExp(key, 'g'), 
          typeof value === 'string' ? `'${value}'` : value
        )
      }
      return eval(evaluatedCondition)
    } catch (error) {
      console.error('Error evaluating condition:', error)
      return false
    }
  }

  const generateTreatmentPlan = (userAnswers, kb) => {
    const plan = []
    
    // Применяем правила лечения
    kb.treatment_rules.forEach(rule => {
      const conditionsMet = rule.conditions.every(condition => 
        evalCondition(condition, null, userAnswers)
      )
      
      if (conditionsMet) {
        plan.push(...rule.recommendations)
      }
    })
    
    // Добавляем общие рекомендации
    kb.general_recommendations.forEach(rec => {
      plan.push(...rec.recommendations)
    })
    
    setTreatmentPlan(plan)
    
    // Финальное логирование
    const finalLog = {
      timestamp: new Date().toISOString(),
      type: 'session_complete',
      answers: userAnswers,
      treatmentPlan: plan,
      sessionDuration: sessionLog.length > 0 ? 
        new Date() - new Date(sessionLog[0].timestamp) : 0
    }
    
    setSessionLog(prev => [...prev, finalLog])
    downloadSessionLog([...sessionLog, finalLog])
  }

  const downloadSessionLog = (log) => {
    const logData = {
      session_id: `sess_${Date.now()}`,
      timestamp: new Date().toISOString(),
      user_type: "врач",
      answers: answers,
      treatment_plan: treatmentPlan,
      session_duration_seconds: Math.floor(
        (new Date() - new Date(sessionLog[0]?.timestamp || new Date())) / 1000
      ),
      status: "completed",
      detailed_log: log
    }
    
    const dataStr = JSON.stringify(logData, null, 2)
    const dataBlob = new Blob([dataStr], { type: 'application/json' })
    
    // В реальном приложении здесь был бы вызов API для сохранения лога
    console.log('Session Log:', logData)
  }

  const restartQuestionnaire = () => {
    setCurrentQuestion(knowledgeBase.questionnaire[0])
    setAnswers({})
    setTreatmentPlan(null)
    setSessionLog([])
  }

  if (!knowledgeBase) {
    return <div className="loading">Загрузка системы...</div>
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Система поддержки принятия решений</h1>
        <p>Переломы проксимального отдела бедренной кости</p>
      </header>

      <main className="app-main">
        {!treatmentPlan ? (
          <Questionnaire
            question={currentQuestion}
            onAnswer={handleAnswer}
            progress={Object.keys(answers).length / knowledgeBase.questionnaire.length * 100}
          />
        ) : (
          <TreatmentPlan
            plan={treatmentPlan}
            answers={answers}
            onRestart={restartQuestionnaire}
          />
        )}
      </main>

      <footer className="app-footer">
        <p>На основе Федеральных клинических рекомендаций 2019 г.</p>
      </footer>
    </div>
  )
}

export default App