
import React, { useState, useRef } from 'react';
import { ServiceType } from '../types';
import { transcribeMedia, enhanceMedia } from '../geminiService';
import { updateStats } from '../firebase';

interface ToolSectionProps {
  onProcess: () => void;
}

const ToolSection: React.FC<ToolSectionProps> = ({ onProcess }) => {
  const [activeTab, setActiveTab] = useState<ServiceType>(ServiceType.TRANSCRIPTION);
  const [file, setFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [resolution, setResolution] = useState('1080p');
  const [statusMessage, setStatusMessage] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setResult(null);
    }
  };

  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        const base64String = (reader.result as string).split(',')[1];
        resolve(base64String);
      };
      reader.onerror = error => reject(error);
    });
  };

  const processFile = async () => {
    if (!file) return;

    // Use window.aistudio which is assumed to be pre-configured in the environment
    if (activeTab === ServiceType.VIDEO_ENHANCEMENT || activeTab === ServiceType.IMAGE_ENHANCEMENT) {
      // @ts-ignore - window.aistudio is provided by the execution context
      const hasKey = await window.aistudio.hasSelectedApiKey();
      if (!hasKey) {
        // @ts-ignore
        await window.aistudio.openSelectKey();
      }
    }

    setIsProcessing(true);
    setResult(null);
    setStatusMessage('Iniciando...');

    try {
      const base64Data = await fileToBase64(file);
      
      if (activeTab === ServiceType.TRANSCRIPTION) {
        setStatusMessage('Transcrevendo...');
        const text = await transcribeMedia(base64Data, file.type);
        setResult(text || 'Falha na transcrição');
        await updateStats('transcriptions');
      } else {
        const isVideo = activeTab === ServiceType.VIDEO_ENHANCEMENT;
        setStatusMessage(isVideo ? 'Processando vídeo...' : 'Processando imagem...');
        const res = await enhanceMedia(base64Data, file.type, resolution, isVideo);
        
        if (res) {
          setResult(res);
          await updateStats('enhancements');
        } else {
          throw new Error("Erro");
        }
      }
      onProcess();
    } catch (error: any) {
      console.error(error);
      if (error.message === "KEY_RESET_REQUIRED") {
        alert("Selecione sua chave de API novamente.");
        // @ts-ignore
        await window.aistudio.openSelectKey();
      } else {
        alert("Erro ao processar. Verifique o arquivo e sua conexão.");
      }
    } finally {
      setIsProcessing(false);
      setStatusMessage('');
    }
  };

  const downloadResult = () => {
    if (!result) return;
    const link = document.createElement("a");
    if (activeTab === ServiceType.TRANSCRIPTION) {
      const blob = new Blob([result], {type: 'text/plain'});
      link.href = URL.createObjectURL(blob);
      link.download = `transcricao-${Date.now()}.txt`;
    } else {
      link.href = result;
      link.download = activeTab === ServiceType.VIDEO_ENHANCEMENT ? `video-${Date.now()}.mp4` : `imagem-${Date.now()}.png`;
    }
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 md:px-6 py-8 md:py-12">
      <div className="bg-white rounded-2xl md:rounded-3xl border border-slate-200 shadow-2xl overflow-hidden mb-8 md:mb-12">
        <div className="flex flex-col sm:flex-row border-b border-slate-100">
          {[
            { id: ServiceType.TRANSCRIPTION, label: 'Transcrição', icon: 'fa-align-left' },
            { id: ServiceType.IMAGE_ENHANCEMENT, label: 'Imagem', icon: 'fa-image' },
            { id: ServiceType.VIDEO_ENHANCEMENT, label: 'Vídeo', icon: 'fa-film' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => { setActiveTab(tab.id); setFile(null); setResult(null); }}
              className={`flex-1 py-4 md:py-6 font-bold text-xs md:text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-all ${
                activeTab === tab.id ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'
              }`}
            >
              <i className={`fas ${tab.icon}`}></i>
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        <div className="p-4 md:p-8">
          <div className="mb-6 md:mb-8">
            <label className="block text-sm font-bold text-slate-700 mb-4">Arquivo de Entrada</label>
            <div 
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-slate-200 rounded-xl md:rounded-2xl p-8 md:p-12 text-center hover:border-indigo-400 hover:bg-indigo-50/50 cursor-pointer transition-all group"
            >
              <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" />
              <div className="w-12 h-12 md:w-16 md:h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-indigo-100">
                <i className={`fas ${file ? 'fa-check text-emerald-500' : 'fa-cloud-upload-alt text-slate-400'} text-xl md:text-2xl`}></i>
              </div>
              <p className="text-slate-600 font-medium text-sm md:text-base truncate max-w-xs mx-auto">
                {file ? file.name : 'Selecionar arquivo'}
              </p>
            </div>
          </div>

          {(activeTab !== ServiceType.TRANSCRIPTION) && (
            <div className="mb-6 md:mb-8">
              <label className="block text-sm font-bold text-slate-700 mb-4">Resolução</label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-4">
                {['720p', '1080p', '2K', '4K'].map(res => (
                  <button
                    key={res}
                    onClick={() => setResolution(res)}
                    className={`py-2 md:py-3 rounded-lg md:rounded-xl border-2 font-bold text-sm transition-all ${
                      resolution === res ? 'border-indigo-600 bg-indigo-50 text-indigo-600' : 'border-slate-100 text-slate-400'
                    }`}
                  >
                    {res}
                  </button>
                ))}
              </div>
            </div>
          )}

          <button
            onClick={processFile}
            disabled={!file || isProcessing}
            className={`w-full py-4 rounded-xl font-bold text-white shadow-xl flex items-center justify-center gap-3 transition-all ${
              !file || isProcessing ? 'bg-slate-300' : 'bg-indigo-600 hover:bg-indigo-700'
            }`}
          >
            {isProcessing ? <><i className="fas fa-circle-notch fa-spin"></i> {statusMessage}</> : <><i className="fas fa-magic"></i> Processar</>}
          </button>
        </div>
      </div>

      {result && (
        <div className="bg-white rounded-2xl md:rounded-3xl border border-slate-200 shadow-xl p-4 md:p-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <h3 className="text-lg md:text-xl font-bold text-slate-800">Resultado</h3>
            <button onClick={downloadResult} className="w-full sm:w-auto bg-emerald-500 text-white px-6 py-2 rounded-lg text-sm font-bold flex items-center justify-center gap-2">
              <i className="fas fa-download"></i> Download
            </button>
          </div>
          
          <div className="bg-slate-50 rounded-xl md:rounded-2xl p-4 md:p-6 border border-slate-100 overflow-auto max-h-[500px]">
            {activeTab === ServiceType.TRANSCRIPTION ? (
              <p className="whitespace-pre-wrap text-slate-700 leading-relaxed font-mono text-xs md:text-sm">{result}</p>
            ) : result.startsWith('http') || result.startsWith('data:video') ? (
              <video src={result} controls className="w-full rounded-lg" />
            ) : (
              <img src={result} alt="Resultado" className="w-full h-auto rounded-lg shadow-sm" />
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ToolSection;
