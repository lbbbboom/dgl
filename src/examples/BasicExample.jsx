import { useEffect } from 'react';

/**
 * 最简单的 GSPL 集成示例
 * 
 * 只需要几行代码即可集成 DHL 服务点定位器
 */
export function BasicExample() {
  useEffect(() => {
    // 初始化 GSPL 全局参数
    window.gspl = window.gspl || {};
    window.gspl.params = {
      countryCode: 'US',
      address: 'New York',
      capability: '86,87',
    };

    // 监听服务点选择事件
    const locator = document.querySelector('gspl-result-page');
    
    const handleSelected = (e) => {
      console.log('选择的服务点:', e.detail);
      // 在这里处理用户选择的服务点
      // 例如: 保存到状态、发送到后端等
    };

    const handleSearch = (e) => {
      console.log('搜索结果:', e.detail);
    };

    locator?.addEventListener('onServicePointSelected', handleSelected);
    locator?.addEventListener('onSearch', handleSearch);

    return () => {
      locator?.removeEventListener('onServicePointSelected', handleSelected);
      locator?.removeEventListener('onSearch', handleSearch);
    };
  }, []);

  return (
    <div style={{ height: '100vh' }}>
      <gspl-result-page></gspl-result-page>
    </div>
  );
}

export default BasicExample;

