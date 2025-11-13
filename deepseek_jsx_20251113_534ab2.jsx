import React, { useState } from 'react'

const Question = ({ question, onAnswer }) => {
  const [selectedValue, setSelectedValue] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!selectedValue && question.required) {
      alert('Пожалуйста, выберите ответ')
      return
    }
    
    onAnswer(question.id, selectedValue)
    setSelectedValue('')
  }

  const handleInputChange = (value) => {
    setSelectedValue(value)
  }

  return (
    <div className="question">
      <div className="question-header">
        <h2>{question.question}</h2>
        {question.reference && (
          <span className="reference">Источник: {question.reference}</span>
        )}
      </div>

      <form onSubmit={handleSubmit} className="question-form">
        {question.type === 'single_choice' && (
          <div className="options">
            {question.options.map((option, index) => (
              <label key={index} className="option-label">
                <input
                  type="radio"
                  name="answer"
                  value={option.value}
                  checked={selectedValue === option.value}
                  onChange={(e) => handleInputChange(e.target.value)}
                />
                <span>{option.text}</span>
              </label>
            ))}
          </div>
        )}

        {question.type === 'number' && (
          <div className="number-input">
            <input
              type="number"
              value={selectedValue}
              onChange={(e) => handleInputChange(parseInt(e.target.value))}
              placeholder="Введите возраст пациента"
              min="0"
              max="120"
            />
          </div>
        )}

        <button type="submit" className="submit-button">
          {question.id === 'Q15' ? 'Сформировать план лечения' : 'Следующий вопрос'}
        </button>
      </form>
    </div>
  )
}

export default Question