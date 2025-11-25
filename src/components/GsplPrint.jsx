/**
 * GSPL 打印组件
 * 
 * 显示可打印的服务点信息页面
 * 包含地图和地址信息
 * 
 * @param {Object} props
 * @param {string} props.className - 自定义样式类
 * @param {Object} props.style - 自定义样式
 */
export function GsplPrint({
  className = '',
  style = {},
}) {
  return (
    <div 
      className={`gspl-print-container ${className}`}
      style={{ 
        width: '100%',
        ...style 
      }}
    >
      <gspl-print></gspl-print>
    </div>
  );
}

export default GsplPrint;

