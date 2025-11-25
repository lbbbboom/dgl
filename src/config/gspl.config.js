/**
 * GSPL Configuration
 * 
 * 在此配置 GSPL 相关参数
 * Configure GSPL related parameters here
 */

export const GSPL_CONFIG = {
  // 默认国家代码 (ISO 3166-1 Alpha-2)
  defaultCountryCode: 'US',
  
  // 默认搜索地址
  defaultAddress: '',
  
  // 默认能力代码
  // 常用代码:
  // 80 - Send Shipment (有标签)
  // 86, 87 - Collect Shipment (取件)
  // 88 - Send Shipment (无账号寄件)
  // 89 - Send Shipment (有账号但无标签)
  // 77 - Duties/Taxes (支付进口税)
  // 81, 82, 83 - Label Free
  defaultCapability: '86,87',
  
  // 最大搜索结果数 (最多50)
  maxResults: 20,
  
  // 最大搜索距离 (km)
  maxDistance: 50,
  
  // 隐藏的UI元素
  // 可选: 'Capability', 'AdvancedSearch', etc.
  hide: '',
  
  // 冻结的UI元素 (不可更改)
  // 可选: 'selectCountry', 'Capability', etc.
  freeze: '',
};

/**
 * 能力代码映射
 * Capability code mapping
 */
export const CAPABILITY_CODES = {
  // 寄件相关
  SEND_WITH_LABEL: '80',           // 有标签寄件
  SEND_WITH_ACCOUNT_NO_LABEL: '89', // 有账号但无标签
  SEND_NO_ACCOUNT: '88',            // 无账号寄件
  
  // 取件相关
  COLLECT_SHIPMENT: '86,87',        // 取件
  
  // 支付相关
  PAY_DUTIES_TAXES: '77',           // 支付进口税
  
  // Label Free
  LABEL_FREE_81: '81',
  LABEL_FREE_82: '82',
  LABEL_FREE_83: '83',
};

/**
 * 常用国家代码
 * Common country codes
 */
export const COUNTRY_CODES = {
  UNITED_STATES: 'US',
  GERMANY: 'DE',
  UNITED_KINGDOM: 'GB',
  FRANCE: 'FR',
  CHINA: 'CN',
  JAPAN: 'JP',
  SINGAPORE: 'SG',
  MALAYSIA: 'MY',
  HONG_KONG: 'HK',
  AUSTRALIA: 'AU',
};

export default GSPL_CONFIG;

