import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ToastProvider } from './context/ToastContext';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import Dashboard from './pages/Dashboard';
import JovensPage from './pages/Jovens';
import InscricoesPage from './pages/Inscricoes';
import EducadoresPage from './pages/Educadores';
import ProjetosPage from './pages/Projetos';
import ProgramasPage from './pages/Programas';
import CursosPage from './pages/Cursos';
import DisciplinasPage from './pages/Disciplinas';
import TurmasPage from './pages/Turmas';
import MatriculasPage from './pages/Matriculas';
import BoletimPage from './pages/Boletim';

export default function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <div className="app-layout">
          <Sidebar />
          <div className="main-area">
            <Topbar />
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/jovens" element={<JovensPage />} />
              <Route path="/inscricoes" element={<InscricoesPage />} />
              <Route path="/educadores" element={<EducadoresPage />} />
              <Route path="/projetos" element={<ProjetosPage />} />
              <Route path="/programas" element={<ProgramasPage />} />
              <Route path="/cursos" element={<CursosPage />} />
              <Route path="/disciplinas" element={<DisciplinasPage />} />
              <Route path="/turmas" element={<TurmasPage />} />
              <Route path="/matriculas" element={<MatriculasPage />} />
              <Route path="/boletim" element={<BoletimPage />} />
            </Routes>
          </div>
        </div>
      </ToastProvider>
    </BrowserRouter>
  );
}
