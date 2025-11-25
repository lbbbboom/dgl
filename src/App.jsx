import { useState, useCallback } from 'react';
import { GsplLocator, GsplCustomLayout } from './components';
import './App.css';

/**
 * DHL Service Point Locator Demo Application
 * 
 * 演示 GSPL JS API v3 的各种集成方式
 */
function App() {
  // 当前显示的视图
  const [view, setView] = useState('result-page');
  
  // 配置参数
  const [config, setConfig] = useState({
    countryCode: 'US',
    address: '',
    capability: '86,87',
  });

  // 选中的服务点
  const [selectedPoint, setSelectedPoint] = useState(null);

  // 搜索结果
  const [searchResults, setSearchResults] = useState(null);

  // 处理搜索事件
  const handleSearch = useCallback((detail) => {
    console.log('Search triggered:', detail);
    setSearchResults(detail);
  }, []);

  // 处理服务点选择
  const handleServicePointSelected = useCallback((detail) => {
    console.log('Service point selected:', detail);
    setSelectedPoint(detail);
  }, []);

  // 处理导航事件
  const handleDirections = useCallback((detail) => {
    console.log('Directions requested:', detail);
  }, []);

  // 处理打印事件
  const handlePrint = useCallback((detail) => {
    console.log('Print requested:', detail);
  }, []);

  // 更新配置
  const updateConfig = useCallback((key, value) => {
    setConfig(prev => ({ ...prev, [key]: value }));
  }, []);

  return (
    <div className="app">
      {/* Header */}
      <header className="app-header">
        <div className="header-content">
          <div className="logo">
            <svg viewBox="0 0 100 30" className="dhl-logo">
              <rect fill="#FFCC00" width="100" height="30" rx="4"/>
              <text x="50" y="21" textAnchor="middle" fill="#D40511" fontSize="18" fontWeight="bold">DHL</text>
            </svg>
            <h1>Service Point Locator</h1>
          </div>
          
          {/* View Switcher */}
          <nav className="view-switcher">
            <button 
              className={view === 'result-page' ? 'active' : ''}
              onClick={() => setView('result-page')}
            >
              完整页面
            </button>
            <button 
              className={view === 'custom-layout' ? 'active' : ''}
              onClick={() => setView('custom-layout')}
            >
              自定义布局
            </button>
          </nav>
        </div>
      </header>

      {/* Config Panel */}
      <div className="config-panel">
        <div className="config-item">
          <label>国家代码</label>
          <select 
            value={config.countryCode} 
            onChange={(e) => updateConfig('countryCode', e.target.value)}
          >
            <option value="US">美国 (US)</option>
            <option value="DE">德国 (DE)</option>
            <option value="GB">英国 (GB)</option>
            <option value="FR">法国 (FR)</option>
            <option value="CN">中国 (CN)</option>
            <option value="JP">日本 (JP)</option>
            <option value="SG">新加坡 (SG)</option>
            <option value="MY">马来西亚 (MY)</option>
            <option value="HK">香港 (HK)</option>
            <option value="AU">澳大利亚 (AU)</option>
          </select>
        </div>

        <div className="config-item">
          <label>默认地址</label>
          <input 
            type="text"
            value={config.address}
            onChange={(e) => updateConfig('address', e.target.value)}
            placeholder="输入搜索地址..."
          />
        </div>

        <div className="config-item">
          <label>服务类型</label>
          <select 
            value={config.capability} 
            onChange={(e) => updateConfig('capability', e.target.value)}
          >
            <option value="86,87">取件 (Collect)</option>
            <option value="80">寄件-有标签 (Send with Label)</option>
            <option value="89">寄件-无标签 (Send without Label)</option>
            <option value="88">寄件-无账号 (Send without Account)</option>
            <option value="77">支付关税 (Duties/Taxes)</option>
          </select>
        </div>
      </div>

      {/* Main Content */}
      <main className="app-main">
        {view === 'result-page' && (
          <GsplLocator
            key={`locator-${config.countryCode}-${config.capability}`}
            countryCode={config.countryCode}
            address={config.address}
            capability={config.capability}
            onSearch={handleSearch}
            onServicePointSelected={handleServicePointSelected}
            onDirections={handleDirections}
            onPrint={handlePrint}
          />
        )}

        {view === 'custom-layout' && (
          <GsplCustomLayout
            key={`custom-${config.countryCode}-${config.capability}`}
            countryCode={config.countryCode}
            address={config.address}
            capability={config.capability}
            showAdvancedSearch={true}
            layout="horizontal"
            onSearch={handleSearch}
            onServicePointSelected={handleServicePointSelected}
          />
        )}
      </main>

      {/* Status Bar */}
      {(selectedPoint || searchResults) && (
        <div className="status-bar">
          {selectedPoint && (
            <div className="status-item">
              <span className="status-label">选中服务点:</span>
              <span className="status-value">{selectedPoint?.name || 'N/A'}</span>
            </div>
          )}
          {searchResults && (
            <div className="status-item">
              <span className="status-label">搜索结果:</span>
              <span className="status-value">
                {searchResults?.servicePoints?.length || 0} 个服务点
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default App;
