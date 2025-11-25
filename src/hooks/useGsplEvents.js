import { useEffect, useCallback, useRef } from 'react';

/**
 * GSPL 事件监听 Hook
 * 
 * 用于监听 GSPL Web Components 的各种事件
 * 
 * @param {string} selector - 组件选择器 (如 "gspl-result-page")
 * @param {Object} handlers - 事件处理函数
 * @param {Function} handlers.onSearch - 搜索事件
 * @param {Function} handlers.onServicePointSelected - 选择服务点事件
 * @param {Function} handlers.onDirections - 导航事件
 * @param {Function} handlers.onPrint - 打印事件
 * @param {Function} handlers.onWebLink - 链接点击事件
 * @param {Function} handlers.onFilterSelected - 筛选事件
 * @param {Function} handlers.onAdvancedSearchClicked - 高级搜索点击事件
 * @param {Function} handlers.onBack - 返回事件
 */
export const useGsplEvents = (selector, handlers = {}) => {
  const elementRef = useRef(null);
  const handlersRef = useRef(handlers);

  // 更新 handlers ref
  useEffect(() => {
    handlersRef.current = handlers;
  }, [handlers]);

  useEffect(() => {
    // 等待 DOM 加载完成
    const setupListeners = () => {
      const element = document.querySelector(selector);
      if (!element) {
        // 如果元素还未加载，等待后重试
        setTimeout(setupListeners, 100);
        return;
      }

      elementRef.current = element;

      // 事件映射
      const eventMap = {
        onSearch: 'onSearch',
        onServicePointSelected: 'onServicePointSelected',
        onDirections: 'onDirections',
        onPrint: 'onPrint',
        onWebLink: 'onWebLink',
        onFilterSelected: 'onFilterSelected',
        onAdvancedSearchClicked: 'onAdvancedSearchClicked',
        onBack: 'onBack',
        onClear: 'clear',
      };

      // 创建事件处理器
      const eventHandlers = {};
      Object.keys(eventMap).forEach((handlerKey) => {
        const eventName = eventMap[handlerKey];
        if (handlersRef.current[handlerKey]) {
          eventHandlers[eventName] = (e) => {
            handlersRef.current[handlerKey](e.detail, e);
          };
          element.addEventListener(eventName, eventHandlers[eventName]);
        }
      });

      // 清理函数
      return () => {
        Object.keys(eventHandlers).forEach((eventName) => {
          element.removeEventListener(eventName, eventHandlers[eventName]);
        });
      };
    };

    const cleanup = setupListeners();

    return () => {
      if (typeof cleanup === 'function') {
        cleanup();
      }
    };
  }, [selector]);

  /**
   * 手动添加事件监听
   */
  const addEventListener = useCallback((eventName, handler) => {
    if (elementRef.current) {
      elementRef.current.addEventListener(eventName, handler);
    }
  }, []);

  /**
   * 手动移除事件监听
   */
  const removeEventListener = useCallback((eventName, handler) => {
    if (elementRef.current) {
      elementRef.current.removeEventListener(eventName, handler);
    }
  }, []);

  return {
    element: elementRef.current,
    addEventListener,
    removeEventListener,
  };
};

export default useGsplEvents;

