import { useCallback } from 'react';
import { useGsplEvents } from '../hooks/useGsplEvents';

/**
 * GSPL 服务点详情组件
 * 
 * 显示单个服务点的详细信息
 * 
 * @param {Object} props
 * @param {Function} props.onDirections - 导航回调
 * @param {Function} props.onPrint - 打印回调
 * @param {Function} props.onWebLink - 链接点击回调
 * @param {string} props.className - 自定义样式类
 * @param {Object} props.style - 自定义样式
 */
export function GsplPointDetail({
  onDirections,
  onPrint,
  onWebLink,
  className = '',
  style = {},
}) {
  // 处理导航事件
  const handleDirections = useCallback((detail) => {
    console.log('🧭 Point Detail Directions:', detail);
    onDirections?.(detail);
  }, [onDirections]);

  // 处理打印事件
  const handlePrint = useCallback((detail) => {
    console.log('🖨️ Point Detail Print:', detail);
    onPrint?.(detail);
  }, [onPrint]);

  // 处理链接点击事件
  const handleWebLink = useCallback((detail) => {
    console.log('🔗 Point Detail Web Link:', detail);
    onWebLink?.(detail);
  }, [onWebLink]);

  // 设置事件监听
  useGsplEvents('gspl-point-detail', {
    onDirections: handleDirections,
    onPrint: handlePrint,
    onWebLink: handleWebLink,
  });

  return (
    <div 
      className={`gspl-point-detail-container ${className}`}
      style={{ 
        width: '100%',
        ...style 
      }}
    >
      <gspl-point-detail></gspl-point-detail>
    </div>
  );
}

export default GsplPointDetail;

