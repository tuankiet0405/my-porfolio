import { useState, useCallback } from 'react';

/**
 * Custom hook to manage page flip state and navigation
 * @param {number} totalPages - Total number of pages in the book
 * @param {number} initialPage - Initial page index (e.g. from URL hash)
 * @returns {object} Page flip state and control methods
 */
const usePageFlip = (totalPages, initialPage = 0) => {
  const safeInitial = Math.max(0, Math.min(totalPages - 1, initialPage));
  const [currentPage, setCurrentPage] = useState(safeInitial);
  const [isAnimating, setIsAnimating] = useState(false);
  const [flippingPage, setFlippingPage] = useState(null);
  const [pendingPage, setPendingPage] = useState(null);
  const [direction, setDirection] = useState(null); // 'forward' | 'backward'
  const [mobileSide, setMobileSide] = useState('front');

  const goToPage = useCallback((pageIndex) => {
    if (isAnimating) return;
    if (pageIndex < 0 || pageIndex >= totalPages) return;
    if (pageIndex === currentPage) return;

    const nextDirection = pageIndex > currentPage ? 'forward' : 'backward';

    setIsAnimating(true);
    setDirection(nextDirection);
    setFlippingPage(nextDirection === 'forward' ? currentPage : pageIndex);
    setPendingPage(pageIndex);
    setMobileSide('front');
  }, [currentPage, isAnimating, totalPages]);

  const completeFlip = useCallback(() => {
    setCurrentPage((previousPage) => pendingPage ?? previousPage);
    setIsAnimating(false);
    setFlippingPage(null);
    setPendingPage(null);
    setDirection(null);
  }, [pendingPage]);

  const showFrontSide = useCallback(() => {
    setMobileSide('front');
  }, []);

  const showBackSide = useCallback(() => {
    setMobileSide('back');
  }, []);

  const toggleMobileSide = useCallback(() => {
    setMobileSide((side) => (side === 'front' ? 'back' : 'front'));
  }, []);

  const nextPage = useCallback(() => {
    if (currentPage < totalPages - 1) {
      goToPage(currentPage + 1);
    }
  }, [currentPage, totalPages, goToPage]);

  const prevPage = useCallback(() => {
    if (currentPage > 0) {
      goToPage(currentPage - 1);
    }
  }, [currentPage, goToPage]);

  const canGoNext = currentPage < totalPages - 1 && !isAnimating;
  const canGoPrev = currentPage > 0 && !isAnimating;

  const isPageFlipped = useCallback((pageIndex) => {
    return pageIndex < currentPage;
  }, [currentPage]);

  const getPageZIndex = useCallback((pageIndex) => {
    if (isAnimating && pageIndex === flippingPage) {
      return 100;
    }
    return totalPages - Math.abs(currentPage - pageIndex);
  }, [currentPage, flippingPage, isAnimating, totalPages]);

  return {
    currentPage,
    isAnimating,
    flippingPage,
    pendingPage,
    direction,
    mobileSide,
    goToPage,
    nextPage,
    prevPage,
    completeFlip,
    showFrontSide,
    showBackSide,
    toggleMobileSide,
    canGoNext,
    canGoPrev,
    isPageFlipped,
    getPageZIndex,
    totalPages
  };
};

export default usePageFlip;
