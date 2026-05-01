import React, { useState } from 'react';
import { Download, Usb, HardDrive, Settings, Check, ChevronRight, Monitor, Shield, Cpu, MemoryStick, Calendar, Play, Terminal } from 'lucide-react';

function App() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      id: 1,
      title: '認識 Winux',
      icon: Monitor,
      content: 'intro'
    },
    {
      id: 2,
      title: '系統需求',
      icon: Settings,
      content: 'requirements'
    },
    {
      id: 3,
      title: '下載 Winux',
      icon: Download,
      content: 'download'
    },
    {
      id: 4,
      title: '製作啟動隨身碟',
      icon: Usb,
      content: 'usb'
    },
    {
      id: 5,
      title: '安裝系統',
      icon: HardDrive,
      content: 'install'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
              <Monitor className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Winux 安裝指南</h1>
              <p className="text-gray-600">最像 Windows 11 的 Linux 系統</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Progress Indicator */}
        <div className="mb-12">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <React.Fragment key={step.id}>
                  <div 
                    className={`flex flex-col items-center cursor-pointer transition-all ${
                      activeStep === index ? 'scale-110' : 'hover:scale-105'
                    }`}
                    onClick={() => setActiveStep(index)}
                  >
                    <div className={`w-16 h-16 rounded-full flex items-center justify-center transition-all ${
                      activeStep === index 
                        ? 'bg-gradient-to-br from-blue-500 to-purple-600 shadow-lg' 
                        : activeStep > index
                        ? 'bg-green-500'
                        : 'bg-gray-200'
                    }`}>
                      {activeStep > index ? (
                        <Check className="w-8 h-8 text-white" />
                      ) : (
                        <Icon className={`w-8 h-8 ${activeStep === index ? 'text-white' : 'text-gray-400'}`} />
                      )}
                    </div>
                    <span className={`mt-2 text-sm font-medium text-center ${
                      activeStep === index ? 'text-blue-600' : 'text-gray-600'
                    }`}>
                      {step.title}
                    </span>
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`flex-1 h-1 mx-4 transition-all ${
                      activeStep > index ? 'bg-green-500' : 'bg-gray-200'
                    }`} />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        {/* Content Sections */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          {/* Step 1: Introduction */}
          {activeStep === 0 && (
            <div className="space-y-6 animate-fade-in">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">什麼是 Winux？</h2>
              
              <div className="prose max-w-none">
                <p className="text-lg text-gray-700 leading-relaxed">
                  Winux 又名 "Windows Linux"，是一款基於 Ubuntu 的作業系統，其主題和工具靈感來自 Microsoft Windows，
                  但沒有任何荒謬的系統要求。
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mt-8">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 border-2 border-blue-200">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Monitor className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">Windows 11 主題</h3>
                      <p className="text-gray-700">熟悉的 Windows 介面，無需學習曲線</p>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6 border-2 border-green-200">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Shield className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">無特殊要求</h3>
                      <p className="text-gray-700">不需要 TPM、安全開機等硬體限制</p>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-6 border-2 border-purple-200">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Play className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">相容 Windows 應用</h3>
                      <p className="text-gray-700">透過 Wine 執行 .exe 和 .msi 程式</p>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl p-6 border-2 border-orange-200">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Calendar className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">長期支援版本</h3>
                      <p className="text-gray-700">LTS 版本提供 5 年免費更新支援</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-amber-50 border-l-4 border-amber-500 p-6 mt-8 rounded-r-lg">
                <div className="flex gap-3">
                  <div className="flex-shrink-0">
                    <svg className="w-6 h-6 text-amber-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-amber-900 mb-1">版本資訊</h4>
                    <p className="text-amber-800">Winux 11.24.04.2 LTS（支援 Windows 10 和 11 主題）</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Requirements */}
          {activeStep === 1 && (
            <div className="space-y-6 animate-fade-in">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">系統需求</h2>
              
              <p className="text-lg text-gray-700">
                Winux 的硬體需求非常低，適用於桌上型電腦和筆記型電腦：
              </p>

              <div className="grid md:grid-cols-2 gap-6 mt-8">
                <div className="bg-white border-2 border-gray-200 rounded-xl p-6 hover:border-blue-400 transition-colors">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Cpu className="w-7 h-7 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">處理器 (CPU)</h3>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <Check className="w-5 h-5 text-green-500" />
                          <span className="text-gray-700">2 核心 CPU (64 位元)</span>
                        </div>
                        <p className="text-sm text-gray-500 ml-7">支援任何現代 64 位元處理器</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white border-2 border-gray-200 rounded-xl p-6 hover:border-blue-400 transition-colors">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center flex-shrink-0">
                      <MemoryStick className="w-7 h-7 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">記憶體 (RAM)</h3>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <Check className="w-5 h-5 text-green-500" />
                          <span className="text-gray-700">最低 2 GB</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Check className="w-5 h-5 text-blue-500" />
                          <span className="text-gray-700 font-semibold">建議 4 GB</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white border-2 border-gray-200 rounded-xl p-6 hover:border-blue-400 transition-colors">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center flex-shrink-0">
                      <HardDrive className="w-7 h-7 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">硬碟空間</h3>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <Check className="w-5 h-5 text-green-500" />
                          <span className="text-gray-700">最低 20 GB</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Check className="w-5 h-5 text-blue-500" />
                          <span className="text-gray-700 font-semibold">建議 SSD 固態硬碟</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white border-2 border-gray-200 rounded-xl p-6 hover:border-blue-400 transition-colors">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Monitor className="w-7 h-7 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">虛擬機安裝</h3>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <Check className="w-5 h-5 text-green-500" />
                          <span className="text-gray-700">安裝客戶端外掛程式</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Check className="w-5 h-5 text-green-500" />
                          <span className="text-gray-700">啟用 3D 支援</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-green-50 border-l-4 border-green-500 p-6 mt-8 rounded-r-lg">
                <div className="flex gap-3">
                  <div className="flex-shrink-0">
                    <Check className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-green-900 mb-1">相容性優勢</h4>
                    <p className="text-green-800">
                      與 Windows 11 不同，Winux 不需要 TPM 2.0、UEFI、安全開機或 POPCNT 等特殊硬體需求，
                      可以在較舊的設備上流暢執行。
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Download */}
          {activeStep === 2 && (
            <div className="space-y-6 animate-fade-in">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">下載 Winux</h2>
              
              <p className="text-lg text-gray-700">
                從官方網站下載 Winux 11.24.04.2 LTS 安裝映像檔：
              </p>

              <div className="mt-8 max-w-2xl mx-auto">
                <a 
                  href="https://wubuntu.org/download/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="block group"
                >
                  <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-10 text-white shadow-lg hover:shadow-2xl transform hover:-translate-y-1 transition-all">
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-20 h-20 bg-white/20 rounded-xl flex items-center justify-center">
                        <Download className="w-10 h-10" />
                      </div>
                      <ChevronRight className="w-10 h-10 group-hover:translate-x-2 transition-transform" />
                    </div>
                    <h3 className="text-3xl font-bold mb-3">官方下載</h3>
                    <p className="text-blue-100 text-lg">從 Winux 官方網站下載最新版本</p>
                    <div className="mt-6 pt-6 border-t border-white/20">
                      <span className="text-blue-100">推薦 · 最新穩定版本 · 官方支援</span>
                    </div>
                  </div>
                </a>
              </div>

              <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-6 mt-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <Download className="w-6 h-6 text-blue-600" />
                  下載步驟
                </h3>
                <ol className="space-y-3">
                  <li className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">1</span>
                    <div className="flex-1 pt-1">
                      <p className="text-gray-700">點擊上方下載按鈕，造訪官方下載頁面</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">2</span>
                    <div className="flex-1 pt-1">
                      <p className="text-gray-700">選擇 Winux 11.24.04.2 LTS 版本（ISO 映像檔）</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">3</span>
                    <div className="flex-1 pt-1">
                      <p className="text-gray-700">等待下載完成，檔案大小約 3-4 GB</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">4</span>
                    <div className="flex-1 pt-1">
                      <p className="text-gray-700">驗證下載的 ISO 檔案完整性（選用但建議執行）</p>
                    </div>
                  </li>
                </ol>
              </div>

              <div className="bg-amber-50 border-l-4 border-amber-500 p-6 rounded-r-lg">
                <div className="flex gap-3">
                  <div className="flex-shrink-0">
                    <svg className="w-6 h-6 text-amber-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-amber-900 mb-1">溫馨提示</h4>
                    <p className="text-amber-800">
                      下載完成後，請勿立即刪除 ISO 檔案，您需要使用它來製作啟動隨身碟。
                      建議使用穩定的網路環境進行下載。
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Create USB */}
          {activeStep === 3 && (
            <div className="space-y-6 animate-fade-in">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">製作啟動隨身碟</h2>
              
              <p className="text-lg text-gray-700">
                使用 Rufus 工具將 Winux ISO 映像檔寫入隨身碟，建立可開機的安裝媒介：
              </p>

              <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-8 text-white shadow-xl mb-8">
                <h3 className="text-2xl font-bold mb-4 flex items-center gap-3">
                  <Usb className="w-8 h-8" />
                  準備工作
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-white/10 rounded-lg p-4 backdrop-blur">
                    <div className="flex items-center gap-2 mb-2">
                      <Check className="w-5 h-5" />
                      <span className="font-semibold">隨身碟需求</span>
                    </div>
                    <p className="text-white/90 text-sm">至少 8GB 容量的 USB 隨身碟</p>
                  </div>
                  <div className="bg-white/10 rounded-lg p-4 backdrop-blur">
                    <div className="flex items-center gap-2 mb-2">
                      <Check className="w-5 h-5" />
                      <span className="font-semibold">資料備份</span>
                    </div>
                    <p className="text-white/90 text-sm">隨身碟資料將被清空，請提前備份</p>
                  </div>
                </div>
              </div>

              <div className="bg-white border-2 border-gray-200 rounded-xl p-6 mb-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <Download className="w-6 h-6 text-blue-600" />
                  下載 Rufus 工具
                </h3>
                <p className="text-gray-700 mb-4">
                  Rufus 是一個免費、開源的 USB 開機碟製作工具，簡單易用且功能強大。
                </p>
                <a 
                  href="https://rufus.ie/zh/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
                >
                  <Download className="w-5 h-5" />
                  下載 Rufus
                  <ChevronRight className="w-5 h-5" />
                </a>
              </div>

              <div className="bg-gray-50 border-2 border-gray-300 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <Settings className="w-6 h-6 text-purple-600" />
                  詳細製作步驟
                </h3>
                <ol className="space-y-4">
                  <li className="flex items-start gap-4 bg-white p-4 rounded-lg">
                    <span className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg">1</span>
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-900 mb-1">插入隨身碟</h4>
                      <p className="text-gray-700">將準備好的隨身碟插入電腦的 USB 插槽</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4 bg-white p-4 rounded-lg">
                    <span className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg">2</span>
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-900 mb-1">執行 Rufus</h4>
                      <p className="text-gray-700">下載並執行 Rufus 程式（免安裝，直接執行）</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4 bg-white p-4 rounded-lg">
                    <span className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg">3</span>
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-900 mb-1">選擇隨身碟裝置</h4>
                      <p className="text-gray-700">在「裝置」下拉選單中選擇您的隨身碟</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4 bg-white p-4 rounded-lg">
                    <span className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg">4</span>
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-900 mb-1">選擇 ISO 映像檔</h4>
                      <p className="text-gray-700">點擊「選擇」按鈕，瀏覽並選擇之前下載的 Winux ISO 檔案</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4 bg-white p-4 rounded-lg">
                    <span className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg">5</span>
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-900 mb-1">設定參數</h4>
                      <div className="text-gray-700 space-y-1 mt-2">
                        <p>• 分割區配置：選擇「GPT」（UEFI）或「MBR」（BIOS/傳統模式）</p>
                        <p>• 檔案系統：保持預設「FAT32」或「NTFS」</p>
                        <p>• 其他選項：保持預設即可</p>
                      </div>
                    </div>
                  </li>
                  <li className="flex items-start gap-4 bg-white p-4 rounded-lg">
                    <span className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg">6</span>
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-900 mb-1">開始製作</h4>
                      <p className="text-gray-700">點擊「開始」按鈕，確認警告提示後開始寫入</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4 bg-white p-4 rounded-lg">
                    <span className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg">7</span>
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-900 mb-1">等待完成</h4>
                      <p className="text-gray-700">等待進度列完成，通常需要 5-15 分鐘</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4 bg-white p-4 rounded-lg border-2 border-green-300">
                    <span className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 text-white rounded-full flex items-center justify-center font-bold text-lg">✓</span>
                    <div className="flex-1">
                      <h4 className="font-bold text-green-900 mb-1">製作完成</h4>
                      <p className="text-gray-700">看到「準備就緒」提示後，安全退出隨身碟</p>
                    </div>
                  </li>
                </ol>
              </div>

              <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-r-lg">
                <div className="flex gap-3">
                  <div className="flex-shrink-0">
                    <svg className="w-6 h-6 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-red-900 mb-1">重要警告</h4>
                    <p className="text-red-800">
                      製作啟動隨身碟會清除隨身碟上的所有資料，請務必提前備份重要檔案！
                      選擇正確的隨身碟裝置，避免誤刪其他磁碟資料。
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 5: Installation */}
          {activeStep === 4 && (
            <div className="space-y-6 animate-fade-in">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">安裝 Winux 系統</h2>
              
              <p className="text-lg text-gray-700">
                使用製作好的啟動隨身碟安裝 Winux 到您的電腦或虛擬機：
              </p>

              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 border-2 border-blue-300 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                    <Monitor className="w-6 h-6 text-blue-600" />
                    實體機安裝
                  </h3>
                  <p className="text-gray-700">直接安裝到桌上型電腦或筆記型電腦</p>
                </div>
                <div className="bg-gradient-to-br from-purple-50 to-purple-100 border-2 border-purple-300 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                    <Settings className="w-6 h-6 text-purple-600" />
                    虛擬機安裝
                  </h3>
                  <p className="text-gray-700">在 VMware、VirtualBox 等虛擬機中安裝</p>
                </div>
              </div>

              <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-8 text-white shadow-xl mb-8">
                <h3 className="text-2xl font-bold mb-4 flex items-center gap-3">
                  <HardDrive className="w-8 h-8" />
                  實體機安裝步驟
                </h3>
                <ol className="space-y-3">
                  <li className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-8 h-8 bg-white/20 rounded-full flex items-center justify-center font-bold backdrop-blur">1</span>
                    <p className="pt-1">插入啟動隨身碟到目標電腦</p>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-8 h-8 bg-white/20 rounded-full flex items-center justify-center font-bold backdrop-blur">2</span>
                    <p className="pt-1">重新啟動電腦，按 F2/F12/DEL/ESC 進入 BIOS 設定</p>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-8 h-8 bg-white/20 rounded-full flex items-center justify-center font-bold backdrop-blur">3</span>
                    <p className="pt-1">設定隨身碟為第一開機項（Boot Priority）</p>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-8 h-8 bg-white/20 rounded-full flex items-center justify-center font-bold backdrop-blur">4</span>
                    <p className="pt-1">儲存設定並重新啟動，進入 Winux 安裝介面</p>
                  </li>
                </ol>
              </div>

              <div className="bg-gray-50 border-2 border-gray-300 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <Play className="w-6 h-6 text-green-600" />
                  安裝過程詳細步驟
                </h3>
                <ol className="space-y-4">
                  <li className="flex items-start gap-4 bg-white p-4 rounded-lg">
                    <span className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 text-white rounded-full flex items-center justify-center font-bold text-lg">1</span>
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-900 mb-1">選擇語言</h4>
                      <p className="text-gray-700">在歡迎介面選擇「繁體中文」作為安裝語言</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4 bg-white p-4 rounded-lg">
                    <span className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 text-white rounded-full flex items-center justify-center font-bold text-lg">2</span>
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-900 mb-1">鍵盤配置</h4>
                      <p className="text-gray-700">選擇鍵盤配置，台灣使用者通常選擇「Chinese」或「English (US)」</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4 bg-white p-4 rounded-lg">
                    <span className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 text-white rounded-full flex items-center justify-center font-bold text-lg">3</span>
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-900 mb-1">網路連線</h4>
                      <p className="text-gray-700">選擇無線網路或跳過此步驟（安裝後也可連線）</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4 bg-white p-4 rounded-lg">
                    <span className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 text-white rounded-full flex items-center justify-center font-bold text-lg">4</span>
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-900 mb-1">更新與軟體</h4>
                      <p className="text-gray-700">選擇「正常安裝」並勾選「下載更新」和「安裝第三方軟體」</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4 bg-white p-4 rounded-lg">
                    <span className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 text-white rounded-full flex items-center justify-center font-bold text-lg">5</span>
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-900 mb-1">安裝類型</h4>
                      <div className="text-gray-700 space-y-1 mt-2">
                        <p>• <strong>清除整個磁碟</strong>：刪除所有內容安裝 Winux（推薦新手）</p>
                        <p>• <strong>雙系統</strong>：與 Windows 共存（需要手動分割）</p>
                        <p>• <strong>自訂</strong>：進階使用者可手動分割磁區</p>
                      </div>
                    </div>
                  </li>
                  <li className="flex items-start gap-4 bg-white p-4 rounded-lg">
                    <span className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 text-white rounded-full flex items-center justify-center font-bold text-lg">6</span>
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-900 mb-1">時區設定</h4>
                      <p className="text-gray-700">選擇您的時區，台灣使用者選擇「Taipei」</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4 bg-white p-4 rounded-lg">
                    <span className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 text-white rounded-full flex items-center justify-center font-bold text-lg">7</span>
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-900 mb-1">建立使用者</h4>
                      <p className="text-gray-700">輸入您的姓名、電腦名稱、使用者名稱和密碼</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4 bg-white p-4 rounded-lg">
                    <span className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 text-white rounded-full flex items-center justify-center font-bold text-lg">8</span>
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-900 mb-1">等待安裝</h4>
                      <p className="text-gray-700">系統開始自動安裝，通常需要 15-30 分鐘</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4 bg-white p-4 rounded-lg border-2 border-green-300">
                    <span className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 text-white rounded-full flex items-center justify-center font-bold text-lg">✓</span>
                    <div className="flex-1">
                      <h4 className="font-bold text-green-900 mb-1">安裝完成</h4>
                      <p className="text-gray-700">看到完成提示後，拔出隨身碟並重新啟動電腦</p>
                    </div>
                  </li>
                </ol>
              </div>

              {/* 注音輸入法安裝區塊 */}
              <div className="bg-gradient-to-br from-cyan-50 to-teal-50 border-2 border-cyan-300 rounded-xl p-6 mt-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <Terminal className="w-7 h-7 text-cyan-600" />
                  安裝新酷音注音輸入法（台灣使用者必備）
                </h3>
                <p className="text-gray-700 mb-4">
                  安裝完成後，透過終端機安裝新酷音（fcitx5-chewing）注音輸入法，讓您可以輸入繁體中文：
                </p>
                <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6 rounded-r-lg">
                  <div className="flex gap-3">
                    <div className="flex-shrink-0">
                      <Check className="w-5 h-5 text-blue-600 mt-0.5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-blue-900 mb-1">推薦使用新酷音</h4>
                      <p className="text-blue-800 text-sm">
                        新酷音（fcitx5-chewing）具備智慧選字功能，能根據上下文自動選擇最適合的字詞，
                        大幅提升中文輸入效率，是台灣使用者的最佳選擇！
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="bg-white rounded-lg p-5 border-2 border-cyan-200">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="flex-shrink-0 w-8 h-8 bg-cyan-600 text-white rounded-full flex items-center justify-center font-bold">1</span>
                      <h4 className="font-bold text-gray-900">開啟終端機</h4>
                    </div>
                    <p className="text-gray-700 ml-11">
                      按下鍵盤快捷鍵 <kbd className="px-2 py-1 bg-gray-100 border border-gray-300 rounded text-sm font-mono">Ctrl + Alt + T</kbd> 
                      或從應用程式選單中搜尋「終端機」(Terminal) 開啟
                    </p>
                  </div>

                  <div className="bg-white rounded-lg p-5 border-2 border-cyan-200 shadow-md">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="flex-shrink-0 w-8 h-8 bg-cyan-600 text-white rounded-full flex items-center justify-center font-bold">2</span>
                      <h4 className="font-bold text-gray-900 flex items-center gap-2">
                        安裝新酷音輸入法
                        <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-semibold">推薦</span>
                      </h4>
                    </div>
                    <p className="text-gray-700 ml-11 mb-3">在終端機中輸入以下指令並按 Enter：</p>
                    <div className="ml-11 bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm overflow-x-auto">
                      sudo apt update && sudo apt install fcitx5-chewing
                    </div>
                    <div className="ml-11 mt-3 bg-amber-50 border border-amber-200 rounded-lg p-3">
                      <p className="text-amber-800 text-sm">
                        <strong>說明：</strong>此指令會先更新套件列表，然後安裝新酷音輸入法
                      </p>
                    </div>
                    <p className="text-gray-600 text-sm ml-11 mt-2">輸入您的密碼後，系統會自動安裝，過程約需 3-5 分鐘</p>
                  </div>

                  <div className="bg-white rounded-lg p-5 border-2 border-cyan-200">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="flex-shrink-0 w-8 h-8 bg-cyan-600 text-white rounded-full flex items-center justify-center font-bold">3</span>
                      <h4 className="font-bold text-gray-900">設定 Fcitx5 為預設輸入法框架</h4>
                    </div>
                    <p className="text-gray-700 ml-11 mb-3">執行以下指令設定 Fcitx5：</p>
                    <div className="ml-11 bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm overflow-x-auto">
                      im-config -n fcitx5
                    </div>
                    <p className="text-gray-600 text-sm ml-11 mt-2">設定 Fcitx5 為系統預設的輸入法管理器</p>
                  </div>

                  <div className="bg-white rounded-lg p-5 border-2 border-cyan-200">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="flex-shrink-0 w-8 h-8 bg-cyan-600 text-white rounded-full flex items-center justify-center font-bold">4</span>
                      <h4 className="font-bold text-gray-900">重新登入或重新啟動</h4>
                    </div>
                    <div className="ml-11 space-y-3">
                      <p className="text-gray-700">登出目前使用者後重新登入，或重新啟動電腦以套用設定</p>
                      <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
                        <p className="text-gray-700 text-sm mb-2"><strong>快速重新啟動指令（選用）：</strong></p>
                        <div className="bg-gray-900 text-green-400 p-3 rounded font-mono text-sm overflow-x-auto">
                          reboot
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-lg p-5 border-2 border-cyan-200">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="flex-shrink-0 w-8 h-8 bg-cyan-600 text-white rounded-full flex items-center justify-center font-bold">5</span>
                      <h4 className="font-bold text-gray-900">設定新酷音輸入法</h4>
                    </div>
                    <div className="ml-11 space-y-2 text-gray-700">
                      <p>• 重新登入後，點選系統托盤中的 Fcitx5 圖示（鍵盤圖示）</p>
                      <p>• 選擇「設定」或「Configure」</p>
                      <p>• 點選「+」新增輸入法</p>
                      <p>• 取消勾選「僅顯示目前語言」</p>
                      <p>• 搜尋「Chewing」或「新酷音」</p>
                      <p>• 選擇「Chewing」並點選「新增」</p>
                    </div>
                  </div>

                  <div className="bg-white rounded-lg p-5 border-2 border-green-300">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="flex-shrink-0 w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center font-bold">✓</span>
                      <h4 className="font-bold text-green-900">開始使用智慧注音</h4>
                    </div>
                    <div className="ml-11 space-y-3">
                      <p className="text-gray-700">
                        現在您可以使用 <kbd className="px-2 py-1 bg-gray-100 border border-gray-300 rounded text-sm font-mono">Ctrl + Space</kbd> 
                        切換輸入法
                      </p>
                      <p className="text-gray-600 text-sm">切換到新酷音注音後，就可以開始輸入繁體中文了！</p>
                      <div className="bg-green-50 border border-green-200 rounded-lg p-3 mt-2">
                        <p className="text-green-800 text-sm">
                          <strong>智慧選字提示：</strong>新酷音會根據您的輸入習慣和上下文自動學習，
                          使用越久，選字越精準！
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-purple-50 border-2 border-purple-300 rounded-xl p-6 mt-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <Settings className="w-6 h-6 text-purple-600" />
                  虛擬機安裝提示
                </h3>
                <div className="space-y-3 text-gray-700">
                  <p>如果在 <strong>VMware</strong> 或 <strong>VirtualBox</strong> 虛擬機中安裝：</p>
                  <ul className="space-y-2 ml-6">
                    <li className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                      <span>建立新虛擬機時選擇「Linux」系統，版本選擇「Ubuntu 64-bit」</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                      <span>分配至少 4GB 記憶體和 20GB 硬碟空間</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                      <span>啟用 3D 圖形加速以獲得更好的效能</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                      <span>安裝後記得安裝 VMware Tools 或 VirtualBox Guest Additions</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-r-lg">
                <div className="flex gap-3">
                  <div className="flex-shrink-0">
                    <Check className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-green-900 mb-1">恭喜！安裝完成</h4>
                    <p className="text-green-800">
                      現在您可以享受 Winux 帶來的熟悉 Windows 介面和 Linux 的強大功能了！
                      首次啟動後，建議更新系統並安裝必要的驅動程式。安裝注音輸入法後，
                      您就可以輕鬆輸入繁體中文了。
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between items-center mt-12 pt-8 border-t-2 border-gray-200">
            <button
              onClick={() => setActiveStep(Math.max(0, activeStep - 1))}
              disabled={activeStep === 0}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${
                activeStep === 0
                  ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  : 'bg-gray-600 hover:bg-gray-700 text-white'
              }`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              上一步
            </button>

            <div className="text-gray-600 font-medium">
              步驟 {activeStep + 1} / {steps.length}
            </div>

            <button
              onClick={() => setActiveStep(Math.min(steps.length - 1, activeStep + 1))}
              disabled={activeStep === steps.length - 1}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${
                activeStep === steps.length - 1
                  ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white'
              }`}
            >
              下一步
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">關於 Winux</h3>
              <p className="text-gray-400">
                Winux 是一款基於 Ubuntu 的作業系統，提供類似 Windows 11 的介面體驗，
                無需特殊硬體要求，適合所有使用者。
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">特色功能</h3>
              <ul className="space-y-2 text-gray-400">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-400" />
                  Windows 10/11 主題
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-400" />
                  相容 Windows 應用程式
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-400" />
                  支援 Android 應用程式
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-400" />
                  長期支援版本
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">資源連結</h3>
              <ul className="space-y-2">
                <li>
                  <a href="https://wubuntu.org" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 transition-colors">
                    官方網站
                  </a>
                </li>
                <li>
                  <a href="https://wubuntu.org/download/" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 transition-colors">
                    下載中心
                  </a>
                </li>
                <li>
                  <a href="https://rufus.ie/zh/" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 transition-colors">
                    Rufus 工具
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>© 2024 Winux 安裝指南 · 台灣繁體中文版 · 詳細步驟教學</p>
          </div>
        </div>
      </footer>

      {/* Add custom CSS for animations */}
      <style>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.5s ease-out;
        }
        kbd {
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
        }
      `}</style>
    </div>
  );
}

export default App;