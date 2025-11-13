import React from 'react'
import Question from './Question'

const Questionnaire = ({ question, onAnswer, progress }) => {
  if (!question) {
    return <div>Вопрос не найден</div>
  }

  return (
    <div className="questionnaire">
      <div className="progress-bar">
        <div 
          className="progress-fill" 
          style={{ width: `${progress}%` }}
        ></div>
      </div>
      
      <Question
        question={question}
        onAnswer={onAnswer}
      />
    </div>
  )
}

export default Questionnaire