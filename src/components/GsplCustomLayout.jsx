import { useEffect, useCallback } from 'react';
import { useGspl } from '../hooks/useGspl';
import { useGsplEvents } from '../hooks/useGsplEvents';
import './GsplCustomLayout.css';

/**
 * GSPL 自定义布局组件
 * 
 * 使用独立的 <gspl-basic-search>, <gspl-map>, <gspl-result-list> 组件
 * 允许自定义布局和样式
 * 
 * @param {Object} props
 * @param {string} props.countryCode - 国家代码
 * @param {string} props.address - 默认搜索地址
 * @param {string} props.capability - 能力代码
 * @param {boolean} props.showAdvancedSearch - 是否显示高级搜索按钮
 * @param {string} props.layout - 布局方式: 'horizontal' | 'vertical'
 * @param {Function} props.onSearch - 搜索回调
 * @param {Function} props.onServicePointSelected - 选择服务点回调
 * @param {string} props.className - 自定义样式类
 */
export function GsplCustomLayout({
  countryCode = 'US',
  address = '',
  capability = '86,87',
  showAdvancedSearch = true,
  layout = 'horizontal',
  onSearch,
  onServicePointSelected,
  className = '',
}) {
  // 初始化 GSPL 参数
  useGspl({
    countryCode,
    address,
    capability,
  });

  // 搜索事件处理
  const handleSearch = useCallback((detail) => {
    console.log('🔍 Custom Layout Search:', detail);
    onSearch?.(detail);
  }, [onSearch]);

  // 服务点选择事件处理
  const handleServicePointSelected = useCallback((detail) => {
    console.log('📍 Custom Layout Service Point Selected:', detail);
    onServicePointSelected?.(detail);
  }, [onServicePointSelected]);

  // 监听搜索组件事件
  useGsplEvents('gspl-basic-search', {
    onSearch: handleSearch,
  });

  // 监听列表组件事件
  useGsplEvents('gspl-result-list', {
    onServicePointSelected: handleServicePointSelected,
    onSearch: handleSearch,
  });

  // 监听地图组件事件
  useGsplEvents('gspl-map', {
    onServicePointSelected: handleServicePointSelected,
  });

  return (
    <div className={`gspl-custom-layout ${layout} ${className}`}>
      {/* 搜索区域 */}
      <div className="gspl-search-section">
        <gspl-basic-search 
          showAdvancedSearch={showAdvancedSearch ? 'true' : 'false'}
        ></gspl-basic-search>
      </div>

      {/* 内容区域 */}
      <div className="gspl-content-section">
        {/* 结果列表 */}
        <div className="gspl-list-wrapper">
          <gspl-result-list></gspl-result-list>
        </div>

        {/* 地图 */}
        <div className="gspl-map-wrapper">
          <gspl-map></gspl-map>
        </div>
      </div>
    </div>
  );
}

export default GsplCustomLayout;

