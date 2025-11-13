import React from 'react'

const TreatmentPlan = ({ plan, answers, onRestart }) => {
  return (
    <div className="treatment-plan">
      <div className="plan-header">
        <h2>Индивидуальный план лечения</h2>
        <button onClick={onRestart} className="restart-button">
          Новый пациент
        </button>
      </div>

      <div className="patient-summary">
        <h3>Данные пациента:</h3>
        <ul>
          {Object.entries(answers).map(([key, value]) => (
            <li key={key}>
              <strong>{key}:</strong> {String(value)}
            </li>
          ))}
        </ul>
      </div>

      <div className="recommendations">
        <h3>Рекомендации по лечению:</h3>
        <ul>
          {plan.map((recommendation, index) => (
            <li key={index} className="recommendation-item">
              {recommendation}
            </li>
          ))}
        </ul>
      </div>

      <div className="plan-footer">
        <p>
          <strong>Примечание:</strong> Данный план сгенерирован на основе 
          Федеральных клинических рекомендаций и должен быть адаптирован 
          под индивидуальные особенности пациента лечащим врачом.
        </p>
      </div>
    </div>
  )
}

export default TreatmentPlan