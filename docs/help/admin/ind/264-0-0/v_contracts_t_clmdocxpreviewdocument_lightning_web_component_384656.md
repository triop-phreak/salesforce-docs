---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4fe7395c49109d3ae93aa3068af9ff966b49dcfd6c38683f7312b9c5580bbf84
title: clmDocxPreviewDocument Lightning Web Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_t_clmdocxpreviewdocument_lightning_web_component_384656.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_clmdocxpreviewdocument_lightning_web_component_384656.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 916d885cb845b37c6637ec3608ab19d8c4765f3ac0d6a96f7ee619ea01a807c5
description: Use this LWC to show thumbnails to allow Microsoft Word or Microsoft PowerPoint downloads.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# clmDocxPreviewDocument Lightning Web Component

Use this LWC to show thumbnails to allow Microsoft Word or Microsoft PowerPoint downloads.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

Note

This feature is available for the following users only:

- ​Salesforce Industries Communications, Media, and Energy Winter '20 and later
- Vlocity Insurance Spring '20 and later

This component is referenced in **clmOsDocxGenerateDocument**, which allows users to download the Microsoft Word DOCX document or Microsoft PowerPoint PPTX document.

The **clmDocxPreviewDocument** LWC is the parent component that contains the child component **clmShowThumbnail** and the grandchild component **clmShowWordPptThumbnail**, displayed as follows:

![Illustrates the component structure.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/clmdocxpreviewdocumentlwcgraphic.png)

## Mark Up Example

See the following sample mark up in a parent LWC.

```
<c-clm-docx-preview-document 
                            content-version-id={wordContentVersionId}
                            download-file-format={downloadFileFormat}
                            document-title={documentTitle}
                            onclmpreviewerror={handleChildErrors}
                            onclmpreviewloaded={handlePreviewLoad}
                        > 
</c-clm-docx-preview-document>
```

## Data Handling

The **clmDocxPreviewDocument.html** file does the following:

- Accepts the data for **contentVersionId**, **contractVersionId**, **downloadFileFormat**, **documentTitle** global variables.
- Invokes **clm-show-thumbnail**

The **clmDocxPreviewDocument.js** file does the following:

- Handles variable declaration and assignments
- Takes the following input parameters when invoked from the Generic Document Generation Omniscript
    
    - **contentVersionId** (Required) Contains the content versionId of the generated document
    - **downloadFileFormat** (Required) Takes the value defined in the **Set Generation Options** element in the Omniscript
        
        ![Illustrates download file format element value in set generation options.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/setgenerationoptionsdownloadfileformat.png)
    - **documentTitle** (Required) Contains the document title
    - **onclmpreviewerror** (Optional) Parent components can listen and handle any error events triggered by **clmDocxPreviewDocument** and its child components using this event.
    - **onclmpreviewloaded** (Optional) This event is triggered when the document thumbnail load is complete and is available for download. The parent LWC can listen to this event and take additional actions.

The **clmDocxPreviewDocument.css** file does the following:

- Handles the styling for **documentTitle** class
- Handles the styling for **documentContainer** class

## Files Included

**clmDocxPreviewDocument** LWC includes the following files:

- **clmDocxPreviewDocument.html**
- **clmDocxPreviewDocument.js**
- **clmDocxPreviewDocument.css**
- **clmDocxPreviewDocument.js-meta.xml**

## Event Handlers

The child component **clmShowThumbnail** of **clmDocxPreviewDocument** handles dispatching the event after the preview is ready. The event name is **clmpreviewloaded**.

These events will be bubbled up to the parent and grandparent components.

The event data contains the details in JSON format with the following keys:

- **isPreviewLoaded** (Boolean) A parameter that can be used for checking if the preview is loaded
- **contractVersionId** (String) A contract version Id of the attached document

## Other Vlocity and Salesforce Lightning Web Components Included

This LWC extends the Salesforce LightningElement component.

Vlocity LWCs included:

- pubsub
- utility

Salesforce Lightning LWCs included:

- spinner
- api
- track
- LightningElement

## Used in Other Vlocity CLM Lightning Web Components

- The **clmOsDocxGenerateWordDocument** LWC includes this component for document download. For details on this LWC, see [clmOsDocxGenerateWordDocument Lightning Web Component](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_clmosdocxgenerateworddocument_lightning_web_component_384448.htm&release=264.0.0&type=5 "Use this top-level Lightning Web Component to generate and attach a Microsoft Word DOCX document or Microsoft PowerPoint PPTX document for any Salesforce object, including contracts, opportunities, quotes, and orders. This LWC contains the following components:").