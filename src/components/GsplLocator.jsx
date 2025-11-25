import { useEffect, useCallback } from 'react';
import { useGspl } from '../hooks/useGspl';
import { useGsplEvents } from '../hooks/useGsplEvents';

/**
 * GSPL 完整定位器组件
 * 
 * 使用 <gspl-result-page> 组件，包含完整的搜索、地图、列表功能
 * 这是最推荐的集成方式，与 DHL 官网布局一致
 * 
 * @param {Object} props
 * @param {string} props.countryCode - 国家代码 (ISO 3166-1 Alpha-2)
 * @param {string} props.address - 默认搜索地址
 * @param {string} props.capability - 能力代码 (如 "86,87")
 * @param {string} props.hide - 隐藏的 UI 元素
 * @param {string} props.freeze - 冻结的 UI 元素
 * @param {Function} props.onSearch - 搜索回调
 * @param {Function} props.onServicePointSelected - 选择服务点回调
 * @param {Function} props.onDirections - 导航回调
 * @param {Function} props.onPrint - 打印回调
 * @param {string} props.className - 自定义样式类
 * @param {Object} props.style - 自定义样式
 */
export function GsplLocator({
  countryCode = 'US',
  address = '',
  capability = '86,87',
  hide = '',
  freeze = '',
  onSearch,
  onServicePointSelected,
  onDirections,
  onPrint,
  className = '',
  style = {},
}) {
  // 初始化 GSPL 参数
  useGspl({
    countryCode,
    address,
    capability,
    hide,
    freeze,
  });

  // 处理搜索事件
  const handleSearch = useCallback((detail) => {
    console.log('🔍 GSPL Search:', detail);
    onSearch?.(detail);
  }, [onSearch]);

  // 处理服务点选择事件
  const handleServicePointSelected = useCallback((detail) => {
    console.log('📍 Service Point Selected:', detail);
    onServicePointSelected?.(detail);
  }, [onServicePointSelected]);

  // 处理导航事件
  const handleDirections = useCallback((detail) => {
    console.log('🧭 Directions:', detail);
    onDirections?.(detail);
  }, [onDirections]);

  // 处理打印事件
  const handlePrint = useCallback((detail) => {
    console.log('🖨️ Print:', detail);
    onPrint?.(detail);
  }, [onPrint]);

  // 设置事件监听
  useGsplEvents('gspl-result-page', {
    onSearch: handleSearch,
    onServicePointSelected: handleServicePointSelected,
    onDirections: handleDirections,
    onPrint: handlePrint,
  });

  return (
    <div 
      className={`gspl-locator-container ${className}`}
      style={{ 
        width: '100%', 
        height: '100%', 
        minHeight: '600px',
        ...style 
      }}
    >
      <gspl-result-page></gspl-result-page>
    </div>
  );
}

export default GsplLocator;

