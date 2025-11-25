/**
 * GSPL 导航组件
 * 
 * 显示到服务点的导航信息
 * 需要配合全局事件使用
 * 
 * @param {Object} props
 * @param {string} props.className - 自定义样式类
 * @param {Object} props.style - 自定义样式
 */
export function GsplDirections({
  className = '',
  style = {},
}) {
  return (
    <div 
      className={`gspl-directions-container ${className}`}
      style={{ 
        width: '100%',
        height: '100%',
        minHeight: '400px',
        ...style 
      }}
    >
      <gspl-directions></gspl-directions>
    </div>
  );
}

export default GsplDirections;

