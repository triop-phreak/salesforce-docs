---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a07ddd02e92b622a07a1fd5bfc8ee2271fcd1f31484ec799b87cf34878381056
title: clmShowWordPptThumbnail Lightning Web Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_t_clmshowwordpptthumbnail_lightning_web_component_385602.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_clmshowwordpptthumbnail_lightning_web_component_385602.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1ed786d214d3bafefcce989b35b445cc4d5eea0d9381cda60751b6e34665894a
description: Use this LWC to show thumbnails for Microsoft Word and Microsoft PowerPoint document.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# clmShowWordPptThumbnail Lightning Web Component

Use this LWC to show thumbnails for Microsoft Word and Microsoft PowerPoint document.

It contains the following components:

- **button**

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

Note

This feature is available for the following users only:

- ​Salesforce Industries Communications, Media, and Energy Winter '20 and later
- Vlocity Insurance Spring '20 and later

This component is referenced in the **clmShowThumbnail** LWC parent component. The main functionality of this component is to show Microsoft Word and Microsoft PowerPoint thumbnails with download button based on the input parameters.

## Data Handling

- clmShowWordPptThumbnail.html
    
    This file does the following:
    
    - Displays only thumbnail if **showDownloadNone** is true
    - Displays Microsoft Word thumbnail with download buttons if **showWordDownload** is true
    - Displays Microsoft PowerPoint thumbnail with download buttons if **showPptDownload** is true
- clmShowWordPptThumbnail.js
    
    This file requires the following input parameters:
    
    - **contentVersionId** (Required) If passed, will be used for download or queried for content version details
    - **showWordDownload** (Required) Enables or hides the Microsoft Word icon and download button. The default is false.
    - **showPptDownload** (Required) Enables or hides the Microsoft PowerPoint icon and download button.
    - **showDownloadNone** (Optional) When true, this does not show the download buttons. The default is false.
    - **downloadNoneCss** (Required when showDownloadNone is true) Used for showing thumbnail without buttons.
- clmShowWordPptThumbnail.css
    
    Handles styling for **Thumbnails**

## Files Included

**clmShowWordPptThumbnail** includes the following files:

- **clmShowWordPptThumbnail.html**
- **clmShowWordPptThumbnail.js**
- **clmShowWordPptThumbnail.css**
- **clmShowWordPptThumbnail.js-meta.xml**

## Other Vlocity and Salesforce Lightning Web Component Included

This LWC extends the Salesforce LightningElement component.

Vlocity LWCs included:

- icon
- pubsub
- utility
- clmUtils

Salesforce LWCs included:

- api
- track
- LightningElement

## Used in Other Vlocity CLM Lightning Web Components

**clmShowThumbnail** includes this component for document downloads. For details, see [clmShowThumbnail Lightning Web Component](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_clmshowthumbnail_lightning_web_component_385347.htm&release=264.0.0&type=5 "Use this LWC to show thumbnails for Microsoft Word and Microsoft PowerPoint documents.").