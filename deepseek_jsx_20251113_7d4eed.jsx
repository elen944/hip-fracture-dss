// Упрощенная версия базы знаний для демонстрации
export const loadKnowledgeBase = () => {
  return {
    questionnaire: [
      {
        id: "Q1",
        question: "Какой тип перелома проксимального отдела бедренной кости у пациента?",
        type: "single_choice",
        required: true,
        reference: "Стр. 13-18, разделы 4.1-4.3",
        options: [
          {"value": "head_fracture", "text": "Перелом головки бедренной кости"},
          {"value": "neck_fracture", "text": "Перелом шейки бедренной кости"},
          {"value": "trochanteric_fracture", "text": "Перелом вертельной области"},
          {"value": "subtrochanteric_fracture", "text": "Подвертельный перелом"}
        ],
        next_conditions: [
          {"condition": "answer == 'head_fracture'", "next_question": "Q2"},
          {"condition": "answer == 'neck_fracture'", "next_question": "Q3"},
          {"condition": "answer == 'trochanteric_fracture'", "next_question": "Q8"},
          {"condition": "answer == 'subtrochanteric_fracture'", "next_question": "Q12"}
        ]
      },
      {
        id: "Q2",
        question: "Тип перелома головки бедренной кости по Pipkin?",
        type: "single_choice",
        required: true,
        reference: "Стр. 14, раздел 4.1",
        options: [
          {"value": "pipkin_1", "text": "Pipkin I (дистальнее ямки головки)"},
          {"value": "pipkin_2", "text": "Pipkin II (проксимальнее ямки головки)"},
          {"value": "pipkin_3", "text": "Pipkin III (с переломом шейки бедра)"},
          {"value": "pipkin_4", "text": "Pipkin IV (с переломом вертлужной впадины)"}
        ],
        next_question: "Q13"
      },
      {
        id: "Q3",
        question: "Тип перелома шейки бедра по Garden?",
        type: "single_choice",
        required: true,
        reference: "Стр. 15, раздел 4.2.1",
        options: [
          {"value": "garden_1_2", "text": "Garden I-II (стабильный)"},
          {"value": "garden_3_4", "text": "Garden III-IV (нестабильный)"}
        ],
        next_conditions: [
          {"condition": "answer == 'garden_1_2'", "next_question": "Q4"},
          {"condition": "answer == 'garden_3_4'", "next_question": "Q5"}
        ]
      },
      {
        id: "Q4",
        question: "Возраст пациента?",
        type: "number",
        required: true,
        reference: "Стр. 29-31, разделы 9.2-9.3",
        next_question: "Q15"
      },
      {
        id: "Q5",
        question: "Возраст пациента?",
        type: "number",
        required: true,
        reference: "Стр. 29-31, разделы 9.2-9.3",
        next_question: "Q15"
      },
      {
        id: "Q15",
        question: "Наличие диагностированного остеопороза?",
        type: "single_choice",
        required: true,
        reference: "Стр. 53, раздел 16",
        options: [
          {"value": "yes", "text": "Да"},
          {"value": "no", "text": "Нет"}
        ]
      }
    ],
    treatment_rules: [
      {
        conditions: ["Q1 == 'neck_fracture'", "Q3 == 'garden_1_2'"],
        recommendations: ["Остеосинтез телескопическими винтами с угловой стабильностью"],
        references: ["Стр. 30, раздел 9.2"]
      },
      {
        conditions: ["Q1 == 'neck_fracture'", "Q3 == 'garden_3_4'", "Q5 >= 60"],
        recommendations: ["Тотальное эндопротезирование тазобедренного сустава"],
        references: ["Стр. 31-32, раздел 9.3.1"]
      },
      {
        conditions: ["Q1 == 'head_fracture'", "Q2 == 'pipkin_2'", "Q13 >= 60"],
        recommendations: ["Тотальное эндопротезирование тазобедренного сустава"],
        references: ["Стр. 30, раздел 9.1"]
      },
      {
        conditions: ["Q15 == 'yes'"],
        recommendations: [
          "Начать/продолжить лечение остеопороза: карбонат кальция 1000-1200 мг/сут + витамин D",
          "Консультация эндокринолога"
        ],
        references: ["Стр. 53, раздел 16"]
      }
    ],
    general_recommendations: [
      {
        type: "analgesia",
        recommendations: ["Парацетамол 1 г в/в 2-3 раза/сут", "Кеторолак 30 мг в/м 2 раза/сут при ВАШ 4-6 баллов"],
        references: ["Стр. 23-24, раздел 6"]
      },
      {
        type: "thromboprophylaxis",
        recommendations: ["НМГ в течение 10-12 недель", "Эластическая компрессия нижних конечностей"],
        references: ["Стр. 39-40, раздел 10"]
      },
      {
        type: "rehabilitation",
        recommendations: ["Активизация в течение 24 часов после операции", "Дыхательная гимнастика", "ЛФК согласно Приложению 5"],
        references: ["Стр. 45-49, раздел 13"]
      }
    ]
  }
}