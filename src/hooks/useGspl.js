import { useEffect, useCallback, useRef } from 'react';
import { GSPL_CONFIG } from '../config/gspl.config';

/**
 * GSPL 参数管理 Hook
 * 
 * 用于设置和管理 window.gspl.params 全局参数
 * 
 * @param {Object} params - GSPL 参数配置
 * @param {string} params.countryCode - ISO 3166-1 Alpha-2 国家代码
 * @param {string} params.address - 搜索地址
 * @param {string} params.capability - 能力代码 (如 "86,87")
 * @param {string} params.hide - 隐藏的 UI 元素
 * @param {string} params.freeze - 冻结的 UI 元素
 * @param {number} params.servicePointResults - 最大结果数
 * @param {number} params.maxDistance - 最大搜索距离
 * 
 * @returns {Object} - GSPL 操作方法
 */
export const useGspl = (params = {}) => {
  const isInitialized = useRef(false);

  // 初始化 GSPL 全局对象
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.gspl = window.gspl || {};
      window.gspl.params = window.gspl.params || {};
      
      // 合并默认配置和用户参数
      const mergedParams = {
        countryCode: params.countryCode || GSPL_CONFIG.defaultCountryCode,
        address: params.address || GSPL_CONFIG.defaultAddress,
        capability: params.capability || GSPL_CONFIG.defaultCapability,
        hide: params.hide || GSPL_CONFIG.hide,
        freeze: params.freeze || GSPL_CONFIG.freeze,
        servicePointResults: params.servicePointResults || GSPL_CONFIG.maxResults,
        maxDistance: params.maxDistance || GSPL_CONFIG.maxDistance,
        ...params,
      };

      // 更新全局参数
      Object.assign(window.gspl.params, mergedParams);
      isInitialized.current = true;
    }
  }, [params]);

  /**
   * 更新单个参数
   */
  const updateParam = useCallback((key, value) => {
    if (window.gspl?.params) {
      window.gspl.params[key] = value;
    }
  }, []);

  /**
   * 批量更新参数
   */
  const updateParams = useCallback((newParams) => {
    if (window.gspl?.params) {
      Object.assign(window.gspl.params, newParams);
    }
  }, []);

  /**
   * 获取当前参数
   */
  const getParams = useCallback(() => {
    return window.gspl?.params || {};
  }, []);

  /**
   * 重置为默认参数
   */
  const resetParams = useCallback(() => {
    if (window.gspl?.params) {
      window.gspl.params = {
        countryCode: GSPL_CONFIG.defaultCountryCode,
        address: GSPL_CONFIG.defaultAddress,
        capability: GSPL_CONFIG.defaultCapability,
        hide: GSPL_CONFIG.hide,
        freeze: GSPL_CONFIG.freeze,
      };
    }
  }, []);

  /**
   * 设置搜索地址并触发搜索
   */
  const setSearchAddress = useCallback((address, countryCode) => {
    if (window.gspl?.params) {
      window.gspl.params.address = address;
      if (countryCode) {
        window.gspl.params.countryCode = countryCode;
      }
    }
  }, []);

  /**
   * 设置能力筛选
   */
  const setCapability = useCallback((capability) => {
    if (window.gspl?.params) {
      window.gspl.params.capability = capability;
    }
  }, []);

  /**
   * 隐藏指定 UI 元素
   */
  const hideElement = useCallback((element) => {
    if (window.gspl?.params) {
      window.gspl.params.hide = element;
    }
  }, []);

  /**
   * 冻结指定 UI 元素
   */
  const freezeElement = useCallback((element) => {
    if (window.gspl?.params) {
      window.gspl.params.freeze = element;
    }
  }, []);

  return {
    isInitialized: isInitialized.current,
    updateParam,
    updateParams,
    getParams,
    resetParams,
    setSearchAddress,
    setCapability,
    hideElement,
    freezeElement,
  };
};

export default useGspl;

