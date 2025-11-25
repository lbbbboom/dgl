import { useState, useEffect, useCallback } from 'react';
import { useGspl } from '../hooks/useGspl';
import { useGsplEvents } from '../hooks/useGsplEvents';
import { CAPABILITY_CODES, COUNTRY_CODES } from '../config/gspl.config';

/**
 * 高级 GSPL 集成示例
 * 
 * 展示如何使用自定义 hooks 和更多配置选项
 */
export function AdvancedExample() {
  // 使用自定义 hook 管理 GSPL 参数
  const { 
    updateParams, 
    setSearchAddress, 
    setCapability,
    freezeElement 
  } = useGspl({
    countryCode: COUNTRY_CODES.UNITED_STATES,
    capability: CAPABILITY_CODES.COLLECT_SHIPMENT,
  });

  // 本地状态
  const [selectedPoint, setSelectedPoint] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  // 处理服务点选择
  const handleServicePointSelected = useCallback((detail) => {
    setSelectedPoint(detail);
    console.log('用户选择了服务点:', detail);
  }, []);

  // 处理搜索
  const handleSearch = useCallback((detail) => {
    console.log('搜索完成:', detail);
  }, []);

  // 使用事件监听 hook
  useGsplEvents('gspl-result-page', {
    onServicePointSelected: handleServicePointSelected,
    onSearch: handleSearch,
  });

  // 手动触发搜索（示例）
  const doSearch = useCallback(() => {
    if (searchQuery) {
      setSearchAddress(searchQuery);
      // 更新参数后，GSPL 组件会自动触发搜索
    }
  }, [searchQuery, setSearchAddress]);

  // 切换服务类型
  const handleCapabilityChange = useCallback((e) => {
    setCapability(e.target.value);
  }, [setCapability]);

  // 锁定国家选择（示例）
  const lockCountry = useCallback(() => {
    freezeElement('selectCountry');
  }, [freezeElement]);

  return (
    <div className="advanced-example">
      {/* 自定义控制面板 */}
      <div className="control-panel" style={{ padding: '16px', background: '#f5f5f5' }}>
        <div style={{ display: 'flex', gap: '16px', marginBottom: '16px' }}>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="输入搜索地址..."
            style={{ padding: '8px', flex: 1 }}
          />
          <button onClick={doSearch} style={{ padding: '8px 16px' }}>
            搜索
          </button>
        </div>

        <div style={{ display: 'flex', gap: '16px' }}>
          <select onChange={handleCapabilityChange} style={{ padding: '8px' }}>
            <option value={CAPABILITY_CODES.COLLECT_SHIPMENT}>取件</option>
            <option value={CAPABILITY_CODES.SEND_WITH_LABEL}>寄件(有标签)</option>
            <option value={CAPABILITY_CODES.SEND_NO_ACCOUNT}>寄件(无账号)</option>
          </select>
          <button onClick={lockCountry} style={{ padding: '8px 16px' }}>
            锁定国家
          </button>
        </div>
      </div>

      {/* 选中的服务点信息 */}
      {selectedPoint && (
        <div className="selected-point" style={{ 
          padding: '16px', 
          background: '#e8f5e9',
          margin: '16px 0'
        }}>
          <h3>已选择服务点:</h3>
          <p><strong>名称:</strong> {selectedPoint.name}</p>
          <p><strong>地址:</strong> {selectedPoint.address?.addressLine1}</p>
          <p><strong>城市:</strong> {selectedPoint.address?.city}</p>
        </div>
      )}

      {/* GSPL 定位器 */}
      <div style={{ height: 'calc(100vh - 200px)' }}>
        <gspl-result-page></gspl-result-page>
      </div>
    </div>
  );
}

export default AdvancedExample;

