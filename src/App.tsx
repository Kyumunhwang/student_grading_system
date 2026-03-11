import { useState } from 'react'
import './App.css'

interface GradeEntry {
  id: number;
  studentName: string;
  subject: string;
  type: 'Quiz' | 'Project' | 'Exam';
  score: number;
  date: string; // 📅 날짜 정보가 추가됐어!
}

function App() {
  // 오늘 날짜를 "YYYY-MM-DD" 형식으로 가져오는 함수야!
  const getToday = () => new Date().toISOString().split('T')[0];

  const [grades, setGrades] = useState<GradeEntry[]>([]);
  
  // 메인 입력 칸들을 위한 기억 장치
  const [name, setName] = useState('');
  const [subject, setSubject] = useState('');
  const [type, setType] = useState<'Quiz' | 'Project' | 'Exam'>('Quiz');
  const [score, setScore] = useState('');
  const [date, setDate] = useState(getToday()); // 📅 기본값은 오늘!

  // 수정 모드용 기억 장치
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editName, setEditName] = useState('');
  const [editSubject, setEditSubject] = useState('');
  const [editType, setEditType] = useState<'Quiz' | 'Project' | 'Exam'>('Quiz');
  const [editScore, setEditScore] = useState('');
  const [editDate, setEditDate] = useState(''); // 📅 수정할 날짜!

  const addGrade = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !subject || !score || !date) {
      alert('날짜를 포함한 모든 칸을 채워주세요! 😊');
      return;
    }
    const newEntry: GradeEntry = {
      id: Date.now(),
      studentName: name,
      subject: subject,
      type: type,
      score: Number(score),
      date: date
    };
    setGrades([...grades, newEntry]);
    setName('');
    setSubject('');
    setScore('');
    setDate(getToday()); // 추가 후에는 다시 오늘 날짜로!
  };

  const deleteGrade = (id: number) => {
    if (window.confirm('정말 삭제할까요? 😊')) {
      setGrades(grades.filter(grade => grade.id !== id));
    }
  };

  const startEdit = (grade: GradeEntry) => {
    setEditingId(grade.id);
    setEditName(grade.studentName);
    setEditSubject(grade.subject);
    setEditType(grade.type);
    setEditScore(String(grade.score));
    setEditDate(grade.date); // 📅 원래 날짜 채워넣기!
  };

  const saveEdit = (id: number) => {
    const updatedGrades = grades.map(grade => 
      grade.id === id 
        ? { ...grade, studentName: editName, subject: editSubject, type: editType, score: Number(editScore), date: editDate }
        : grade
    );
    setGrades(updatedGrades);
    setEditingId(null);
  };

  const average = grades.length > 0 
    ? (grades.reduce((sum, g) => sum + g.score, 0) / grades.length).toFixed(2)
    : 0;

  return (
    <div className="container">
      <h1>🎓 스마트 성적 관리 시스템</h1>
      <p>날짜별로 성적을 더 꼼꼼하게 관리해보세요! 😊</p>

      <form onSubmit={addGrade} className="input-form">
        <div className="input-row">
          <input type="text" placeholder="학생 이름" value={name} onChange={(e) => setName(e.target.value)} />
          <input type="text" placeholder="교과목" value={subject} onChange={(e) => setSubject(e.target.value)} />
        </div>
        <div className="input-row">
          <select value={type} onChange={(e) => setType(e.target.value as any)}>
            <option value="Quiz">📝 Quiz</option>
            <option value="Project">💻 Project</option>
            <option value="Exam">📝 Exam</option>
          </select>
          <input type="number" placeholder="점수" value={score} onChange={(e) => setScore(e.target.value)} />
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} title="시험 날짜" />
        </div>
        <button type="submit" className="add-btn">성적 추가하기! ✨</button>
      </form>

      <div className="summary">
        <div className="summary-item">
          <span>평균 점수</span>
          <strong>{average}점</strong>
        </div>
        <div className="summary-item">
          <span>등록된 성적</span>
          <strong>{grades.length}개</strong>
        </div>
      </div>

      <div className="list-container">
        <h3>📊 성적 기록 목록</h3>
        <ul className="grade-list">
          {grades.map((grade) => (
            <li key={grade.id} className={`grade-item ${grade.type} ${editingId === grade.id ? 'editing' : ''}`}>
              {editingId === grade.id ? (
                <div className="edit-mode">
                  <div className="edit-inputs">
                    <input type="text" value={editName} onChange={(e) => setEditName(e.target.value)} />
                    <input type="text" value={editSubject} onChange={(e) => setEditSubject(e.target.value)} />
                    <select value={editType} onChange={(e) => setEditType(e.target.value as any)}>
                      <option value="Quiz">Quiz</option>
                      <option value="Project">Project</option>
                      <option value="Exam">Exam</option>
                    </select>
                    <input type="number" value={editScore} onChange={(e) => setEditScore(e.target.value)} />
                    <input type="date" value={editDate} onChange={(e) => setEditDate(e.target.value)} />
                  </div>
                  <div className="edit-actions">
                    <button onClick={() => saveEdit(grade.id)} className="save-btn">저장</button>
                    <button onClick={() => setEditingId(null)} className="cancel-btn">취소</button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="grade-info">
                    <span className="date-tag">📅 {grade.date}</span>
                    <span className="student-name">{grade.studentName}</span>
                    <span className="subject-tag">{grade.subject}</span>
                    <span className="type-tag">{grade.type}</span>
                    <span className="grade-score-text"><strong>{grade.score}</strong>점</span>
                  </div>
                  <div className="grade-actions">
                    <button onClick={() => startEdit(grade)} className="edit-btn-small" title="수정">✏️</button>
                    <button onClick={() => deleteGrade(grade.id)} className="delete-btn-small" title="삭제">🗑️</button>
                  </div>
                </>
              )}
            </li>
          ))}
        </ul>
        {grades.length === 0 && <p className="empty-msg">아직 기록된 성적이 없어요! ✍️</p>}
      </div>
    </div>
  )
}

export default App
