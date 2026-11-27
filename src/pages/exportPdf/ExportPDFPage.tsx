import { useEffect, useRef } from 'react';
import { ExportPdfBodyPreview } from '@/pages/exportPdf/ExportPdfBodyPreview';
import { ExportPdfCoverPages, ExportPdfCoverSidebar } from '@/pages/exportPdf/ExportPdfCoverSection';
import { ExportPdfShell } from '@/pages/exportPdf/ExportPdfShell';
import { exportPdfLoadDebug } from '@/pages/exportPdf/exportPdfLoadDebug';
import type { ExportPDFPageProps } from '@/pages/exportPdf/exportPdfTypes';
import { useExportPdfCover } from '@/pages/exportPdf/hooks/useExportPdfCover';
import { useExportPdfCoverChrome } from '@/pages/exportPdf/hooks/useExportPdfCoverChrome';
import { useExportPdfDocument } from '@/pages/exportPdf/hooks/useExportPdfDocument';
import { useExportPdfHaimTableInteractions } from '@/pages/exportPdf/hooks/useExportPdfHaimTableInteractions';
import { useExportPdfImageInteractions } from '@/pages/exportPdf/hooks/useExportPdfImageInteractions';
import { useExportPdfPreviewRefs } from '@/pages/exportPdf/hooks/useExportPdfPreviewRefs';
import { useExportPdfPrintActions } from '@/pages/exportPdf/hooks/useExportPdfPrintActions';
import { useExportPdfPrintChrome } from '@/pages/exportPdf/hooks/useExportPdfPrintChrome';
import { useExportPdfPrintLayout } from '@/pages/exportPdf/hooks/useExportPdfPrintLayout';
import { useExportPdfToc } from '@/pages/exportPdf/hooks/useExportPdfToc';
import { getPrintPageMarginsMm, loadPrintPageLayout } from '@/utils/printPageLayout';
import PrintChromePlacementConfirmModal from '@/components/print/PrintChromePlacementConfirmModal';
import PrintChromePlacementDiscardModal from '@/components/print/PrintChromePlacementDiscardModal';
import PrintChromePlacementBar from '@/components/print/PrintChromePlacementBar';

export default function ExportPDFPage(props: ExportPDFPageProps) {
  const refs = useExportPdfPreviewRefs();
  const printLayoutRef = useRef(loadPrintPageLayout());

  useEffect(() => {
    exportPdfLoadDebug('page:mount', {
      isDocumentLoading: Boolean(props.isDocumentLoading),
      hasNavigationSession: Boolean(props.hasNavigationSession),
      documentFileId: props.documentFile?.id ?? null,
      documentValueLength:
        typeof props.documentValue === 'string' ? props.documentValue.length : 0,
      openCoverEdit: Boolean(props.openCoverEdit),
    });
    return () => {
      exportPdfLoadDebug('page:unmount');
    };
  }, []);

  useEffect(() => {
    exportPdfLoadDebug('page:document-loading', {
      isDocumentLoading: Boolean(props.isDocumentLoading),
      documentFileId: props.documentFile?.id ?? null,
      documentValueLength:
        typeof props.documentValue === 'string' ? props.documentValue.length : 0,
    });
  }, [props.documentFile?.id, props.documentValue, props.isDocumentLoading]);

  const doc = useExportPdfDocument({ ...props, refs, printLayoutRef });
  const printChromeState = useExportPdfPrintChrome({
    previewValue: doc.previewValue,
    setPreviewValue: doc.setPreviewValue,
  });
  const cover = useExportPdfCover({
    setPreviewValue: doc.setPreviewValue,
    currentFile: doc.currentFile,
    activeCover: doc.activeCover,
    parsedCover: doc.parsedCover,
    openCoverEdit: doc.openCoverEdit,
    printLayoutRef,
  });
  const layout = useExportPdfPrintLayout({
    bodyMarkdown: doc.bodyMarkdown,
    currentFile: doc.currentFile,
    documentSettings: doc.documentSettings,
    previewValue: doc.previewValue,
    activeCover: doc.activeCover,
    hasEnabledCover: doc.hasEnabledCover,
    coverEditMode: cover.coverEditMode,
    handleCoverChange: cover.handleCoverChange,
    refs,
    printLayoutRef,
  });
  const chrome = useExportPdfCoverChrome(cover.coverLayersDetached);
  const toc = useExportPdfToc({
    bodyMarkdown: doc.bodyMarkdown,
    setPreviewValue: doc.setPreviewValue,
    currentFileRef: doc.currentFileRef,
    previewValueRef: doc.previewValueRef,
    activeCover: doc.activeCover,
    bodyPageCount: layout.bodyPageCount,
    effectivePages: layout.effectivePages,
    isLiveScroll1: layout.isLiveScroll1,
    previewView: layout.previewView,
    setFlipIndex: layout.setFlipIndex,
    refs,
  });
  const images = useExportPdfImageInteractions({
    previewValue: doc.previewValue,
    setPreviewValue: doc.setPreviewValue,
    currentFile: doc.currentFile,
    currentFileRef: doc.currentFileRef,
    previewValueRef: doc.previewValueRef,
    refs,
  });
  const tables = useExportPdfHaimTableInteractions({
    previewValue: doc.previewValue,
    setPreviewValue: doc.setPreviewValue,
    previewValueRef: doc.previewValueRef,
    refs,
  });

  useExportPdfPrintActions({
    handleSave: doc.handleSave,
    activeCover: doc.activeCover,
    handleExport: layout.handleExport,
    printLayout: layout.printLayout,
    setFontModalOpen: layout.setFontModalOpen,
    setPreviewView: layout.setPreviewView,
    updatePreviewView: layout.updatePreviewView,
    updatePrintLayout: layout.updatePrintLayout,
    setPaginationMode: layout.setPaginationMode,
    openChromeModal: printChromeState.openChromeModal,
    addPageNumberAndOpen: printChromeState.addPageNumberAndOpen,
    addTextAndOpen: printChromeState.addTextAndOpen,
    addImageAndOpen: printChromeState.addImageAndOpen,
    coverEditMode: cover.coverEditMode,
    coverSelectedIds: cover.coverSelectedIds,
    onCoverChange: cover.onCoverChange,
    toggleCoverEditMode: cover.toggleCoverEditMode,
    setCoverPlaceMode: cover.setCoverPlaceMode,
    setTocVisible: toc.setTocVisible,
    navigatePreviewToHeading: toc.navigatePreviewToHeading,
    tocItems: toc.tocItems,
    refs,
  });

  const pageMarginsMm = getPrintPageMarginsMm(layout.printLayout);

  const coverPages = (
    <ExportPdfCoverPages
      coverEditMode={cover.coverEditMode}
      activeCover={doc.activeCover}
      hasEnabledCover={doc.hasEnabledCover}
      isLiveScroll1={layout.isLiveScroll1}
      coverPageRef={refs.coverPageRef}
      coverSelectedIds={cover.coverSelectedIds}
      setCoverSelectedIds={cover.setCoverSelectedIds}
      onCoverChange={cover.onCoverChange}
      getPresignedUrl={layout.getPresignedUrl}
      currentFile={doc.currentFile}
      coverCenterSnap={cover.coverCenterSnap}
      coverCenterSnapTolerance={cover.coverCenterSnapTolerance}
      coverObjectSnap={cover.coverObjectSnap}
      coverObjectSnapTolerance={cover.coverObjectSnapTolerance}
      coverTextContainerOutline={cover.coverTextContainerOutline}
      coverPlacePreview={cover.coverPlacePreview}
      coverPlaceMode={cover.coverPlaceMode}
      setCoverPlaceMode={cover.setCoverPlaceMode}
      undoCover={cover.undoCover}
      redoCover={cover.redoCover}
      printChrome={printChromeState.parsedChrome}
      printChromeMarginsMm={pageMarginsMm}
      bodyPageCount={layout.bodyPageCount}
      chromeEditable
      chromeDraftPlacement={printChromeState.livePlacementDraft}
      onChromePlacementDraftChange={printChromeState.onPlacementDraftChange}
      onChromePlacementDraftCommit={printChromeState.onPlacementDraftCommit}
      onChromeRequestCancelPlacement={printChromeState.requestCancelPlacement}
    />
  );

  const previewContent = (
    <ExportPdfBodyPreview
      coverPages={coverPages}
      isLiveScroll1={layout.isLiveScroll1}
      tocVisible={toc.tocVisible}
      previewViewZoomPercent={layout.previewView.zoomPercent}
      effectiveNavigation={layout.effectiveNavigation}
      effectivePages={layout.effectivePages}
      firstPageSingle={layout.previewView.firstPageSingle}
      onStageZoomChange={layout.handleStageZoomChange}
      pageSizeId={layout.printLayout.pageSizeId}
      bodyPageCount={layout.bodyPageCount}
      packLayoutKey={layout.packLayoutKey}
      pagedStatus={layout.pagedStatus}
      pagedErrorMessage={layout.pagedErrorMessage}
      pagedHasPages={layout.pagedHasPages}
      activeCover={doc.activeCover}
      getPresignedUrl={layout.getPresignedUrl}
      flipIndex={layout.flipIndex}
      setFlipIndex={layout.setFlipIndex}
      setStageVisiblePages={layout.setStageVisiblePages}
      pagesHostRef={refs.pagesHostRef}
      paperContentRef={refs.paperContentRef}
      imageMaxProbeRef={refs.imageMaxProbeRef}
      metricRef={layout.metricRef}
      bodyMarkdown={doc.bodyMarkdown}
      previewFootnotesRenderKey={layout.previewFootnotesRenderKey}
      previewEngine={layout.previewEngine}
      paginationMode={layout.paginationMode}
      printChrome={printChromeState.parsedChrome}
      printChromeMarginsMm={pageMarginsMm}
      chromeEditable
      chromeDraftPlacement={printChromeState.livePlacementDraft}
      onChromePlacementDraftChange={printChromeState.onPlacementDraftChange}
      onChromePlacementDraftCommit={printChromeState.onPlacementDraftCommit}
      onChromeRequestCancelPlacement={printChromeState.requestCancelPlacement}
    />
  );

  const coverSidebar = (
    <ExportPdfCoverSidebar
      coverEditMode={cover.coverEditMode}
      activeCover={doc.activeCover}
      hasEnabledCover={doc.hasEnabledCover}
      isLiveScroll1={layout.isLiveScroll1}
      coverPageRef={refs.coverPageRef}
      coverSelectedIds={cover.coverSelectedIds}
      setCoverSelectedIds={cover.setCoverSelectedIds}
      onCoverChange={cover.onCoverChange}
      getPresignedUrl={layout.getPresignedUrl}
      currentFile={doc.currentFile}
      coverCenterSnap={cover.coverCenterSnap}
      coverCenterSnapTolerance={cover.coverCenterSnapTolerance}
      coverObjectSnap={cover.coverObjectSnap}
      coverObjectSnapTolerance={cover.coverObjectSnapTolerance}
      coverTextContainerOutline={cover.coverTextContainerOutline}
      coverPlacePreview={cover.coverPlacePreview}
      coverPlaceMode={cover.coverPlaceMode}
      setCoverPlaceMode={cover.setCoverPlaceMode}
      undoCover={cover.undoCover}
      redoCover={cover.redoCover}
      tocTopPx={toc.tocTopPx}
      coverSidebarWidth={chrome.coverSidebarWidth}
      coverSidebarResizing={chrome.coverSidebarResizing}
      coverSidebarResizeHandleProps={chrome.coverSidebarResizeHandleProps}
      coverLayersDetached={cover.coverLayersDetached}
      handleCoverLayersDetachedChange={cover.handleCoverLayersDetachedChange}
      coverLayersSidebarWidth={chrome.coverLayersSidebarWidth}
      coverLayersSidebarResizing={chrome.coverLayersSidebarResizing}
      coverLayersSidebarResizeHandleProps={chrome.coverLayersSidebarResizeHandleProps}
      handleCoverCenterSnapChange={cover.handleCoverCenterSnapChange}
      handleCoverCenterSnapToleranceChange={cover.handleCoverCenterSnapToleranceChange}
      handleCoverObjectSnapChange={cover.handleCoverObjectSnapChange}
      handleCoverObjectSnapToleranceChange={cover.handleCoverObjectSnapToleranceChange}
      handleCoverTextContainerOutlineChange={cover.handleCoverTextContainerOutlineChange}
      handleCoverPlacePreviewChange={cover.handleCoverPlacePreviewChange}
      canUndoCover={cover.canUndoCover}
      canRedoCover={cover.canRedoCover}
    />
  );

  return (
    <>
    <ExportPdfShell
      isDocumentLoading={Boolean(props.isDocumentLoading)}
      hasNavigationSession={Boolean(props.hasNavigationSession)}
      locationState={doc.locationState}
      routeExportPath={doc.routeExportPath}
      previewValue={doc.previewValue}
      handleBack={doc.handleBack}
      fontStyleVars={layout.fontStyleVars}
      documentSettings={doc.documentSettings}
      printLayout={layout.printLayout}
      printPageInnerPx={layout.printPageInnerPx}
      headerRef={refs.headerRef}
      setPreviewContainerRef={refs.setPreviewContainerRef}
      previewContainerRef={refs.previewContainerRef}
      previewPanRoot={refs.previewPanRoot}
      paperContentRef={refs.paperContentRef}
      previewValueRef={refs.previewValueRef}
      currentFileRef={refs.currentFileRef}
      setPreviewValue={doc.setPreviewValue}
      handleSave={doc.handleSave}
      handleExport={layout.handleExport}
      isExportingPdf={layout.isExportingPdf}
      isSaving={doc.isSaving}
      isDirty={doc.isDirty}
      currentFile={doc.currentFile}
      setFontModalOpen={layout.setFontModalOpen}
      fontModalOpen={layout.fontModalOpen}
      fonts={layout.fonts}
      setFonts={layout.setFonts}
      chromeModalOpen={printChromeState.chromeModalOpen}
      setChromeModalOpen={printChromeState.setChromeModalOpen}
      printChrome={printChromeState.parsedChrome}
      applyPrintChrome={printChromeState.applyChrome}
      toggleCoverEditMode={cover.toggleCoverEditMode}
      coverEditMode={cover.coverEditMode}
      parsedCover={doc.parsedCover}
      updatePrintLayout={layout.updatePrintLayout}
      updatePreviewView={layout.updatePreviewView}
      previewView={layout.previewView}
      tocVisible={toc.tocVisible}
      setTocVisible={toc.setTocVisible}
      isLiveScroll1={layout.isLiveScroll1}
      coverChromeWidth={chrome.coverChromeWidth}
      tocWidth={toc.tocWidth}
      tocTopPx={toc.tocTopPx}
      tocResizing={toc.tocResizing}
      tocResizeHandleProps={toc.tocResizeHandleProps}
      tocListRef={toc.tocListRef}
      tocProgrammaticScrollRef={toc.tocProgrammaticScrollRef}
      tocAutoFollowPausedUntilRef={toc.tocAutoFollowPausedUntilRef}
      wrapTitles={toc.wrapTitles}
      setWrapTitles={toc.setWrapTitles}
      tocItems={toc.tocItems}
      visibleHeadingIds={toc.visibleHeadingIds}
      handleTocItemClick={toc.handleTocItemClick}
      setHeadingPgbrModalState={toc.setHeadingPgbrModalState}
      pagesHostRef={refs.pagesHostRef}
      coverPageRef={refs.coverPageRef}
      hasEnabledCover={doc.hasEnabledCover}
      bodyPageCount={layout.bodyPageCount}
      paginationMode={layout.paginationMode}
      onPaginationModeChange={layout.setPaginationMode}
      stageVisiblePages={layout.stageVisiblePages}
      previewContent={previewContent}
      coverSidebar={coverSidebar}
      wikiImageModalState={images.wikiImageModalState}
      setWikiImageModalState={images.setWikiImageModalState}
      handleApplyWikiImageSize={images.handleApplyWikiImageSize}
      startFreeTransform={images.startFreeTransform}
      handleCropWikiImage={images.handleCropWikiImage}
      handleConvertMarkdownToWiki={images.handleConvertMarkdownToWiki}
      handleConvertToImgbb={images.handleConvertToImgbb}
      freeTransformState={images.freeTransformState}
      freeTransformOverlayRect={images.freeTransformOverlayRect}
      freeTransformConfirmOpen={images.freeTransformConfirmOpen}
      setFreeTransformConfirmOpen={images.setFreeTransformConfirmOpen}
      isLeaveBlocked={doc.isLeaveBlocked}
      handleNavGuardSaveAndLeave={doc.handleNavGuardSaveAndLeave}
      resetLeave={doc.resetLeave}
      handleNavGuardDiscardAndLeave={doc.handleNavGuardDiscardAndLeave}
      handleConfirmTransformApply={images.handleConfirmTransformApply}
      handleConfirmTransformReset={images.handleConfirmTransformReset}
      headingPgbrModalState={toc.headingPgbrModalState}
      handleInsertPgbrBeforeHeading={toc.handleInsertPgbrBeforeHeading}
      haimTableEdit={tables.haimTableEdit}
      onHaimTableEditFailed={tables.onEditFailed}
    />
      <PrintChromePlacementBar
        draft={printChromeState.placementDraft}
        onConfirm={printChromeState.openPlacementConfirm}
        onCancel={printChromeState.requestCancelPlacement}
      />
      <PrintChromePlacementConfirmModal
        open={printChromeState.placementConfirmOpen}
        draft={printChromeState.placementDraft}
        onApplyAll={printChromeState.applyPlacementAll}
        onApplyThisPage={printChromeState.applyPlacementThisPage}
        onCancel={printChromeState.closePlacementConfirm}
      />
      <PrintChromePlacementDiscardModal
        open={printChromeState.placementDiscardConfirmOpen}
        onConfirmDiscard={printChromeState.confirmDiscardPlacement}
        onKeepEditing={printChromeState.closePlacementDiscardConfirm}
      />
    </>
  );
}
