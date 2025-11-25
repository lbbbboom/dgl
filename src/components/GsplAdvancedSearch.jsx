import { useCallback } from 'react';
import { useGspl } from '../hooks/useGspl';
import { useGsplEvents } from '../hooks/useGsplEvents';

/**
 * GSPL 高级搜索组件
 * 
 * 包含更多筛选条件：营业时间、尺寸、服务类型等
 * 
 * @param {Object} props
 * @param {string} props.countryCode - 国家代码
 * @param {string} props.capability - 能力代码
 * @param {Function} props.onSearch - 搜索回调
 * @param {Function} props.onBack - 返回回调
 * @param {Function} props.onClear - 清除回调
 * @param {string} props.className - 自定义样式类
 * @param {Object} props.style - 自定义样式
 */
export function GsplAdvancedSearch({
  countryCode = 'US',
  capability = '86,87',
  onSearch,
  onBack,
  onClear,
  className = '',
  style = {},
}) {
  // 初始化 GSPL 参数
  useGspl({
    countryCode,
    capability,
  });

  // 处理搜索事件
  const handleSearch = useCallback((detail) => {
    console.log('🔍 Advanced Search:', detail);
    onSearch?.(detail);
  }, [onSearch]);

  // 处理返回事件
  const handleBack = useCallback((detail) => {
    console.log('⬅️ Advanced Search Back:', detail);
    onBack?.(detail);
  }, [onBack]);

  // 处理清除事件
  const handleClear = useCallback((detail) => {
    console.log('🗑️ Advanced Search Clear:', detail);
    onClear?.(detail);
  }, [onClear]);

  // 设置事件监听
  useGsplEvents('gspl-advanced-search', {
    onSearch: handleSearch,
    onBack: handleBack,
    onClear: handleClear,
  });

  return (
    <div 
      className={`gspl-advanced-search-container ${className}`}
      style={{ 
        width: '100%',
        ...style 
      }}
    >
      <gspl-advanced-search></gspl-advanced-search>
    </div>
  );
}

export default GsplAdvancedSearch;

