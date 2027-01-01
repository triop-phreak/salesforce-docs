---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 69d37cbbaadbde9eb7e823b87cb871e8662a9f57e5aa3d4466803cd94dd150b1
title: Attachments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_framework_api_attachment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_framework_api_attachment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6cb0b10c9f3034f73a92ea61da708497ba6430f66ba3aed4063ec8caf0d9c610
description: Attachment is a class that is used to work with media paths. It can be used from the UI thread that is inside UI plugins.
products:
  - Consumer Goods
release: "264"
---
# Attachments

Attachment is a class that is used to work with media paths. It can be used from the UI thread that is inside UI plugins.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

- **[getFileExtension(blobMeta)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_framework_api_attachments_get_file_ext.htm&release=264.0.0&type=5)**  
    Gets the file name including the extension.
- **[getOpenMediaFileEventName(fileExtension)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_framework_api_attachments_open_media_file_event_name.htm&release=264.0.0&type=5)**  
    Gets the event name to be used for opening the media file.
- **[getPathAsync(blobMeta, fileType)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_framework_api_attachments_get_path_async.htm&release=264.0.0&type=5)**  
    Gets the complete path of the attachment.
- **[getPreviewPathAsync(blobMeta, path, fileType)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_framework_api_attachments_get_preview_path_async.htm&release=264.0.0&type=5)**  
    Gets the complete path of the preview attachment