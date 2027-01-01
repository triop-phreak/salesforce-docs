---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4c34011dd38b5144e1819841465f3a41b8c61c4d4a720ebbf2b9bf41b4ef9940
title: Add a Blank Document
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/quip_sf_add_a_blank_document.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.quip_sf_add_a_blank_document.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8ce23f80995d61ec56011baf2ed5147cb1f64637178e4cd15225fe4b5b6498bd
description: Create a blank Quip document that’s automatically linked to a Salesforce record.
products:
  - Quip
  - Cross Cloud
release: "264"
---
# Add a Blank Document

Create a blank Quip document that’s automatically linked to a Salesforce record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

You can add a document to the Quip Document component only if your admin configured the component to let you do so.

1. In the Quip Document component for a record, click **New Document**.
    
    ![Before you embed a document, the Quip Document component includes three buttons: Choose Document, New Document, and Open Template Library.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/anywhere_app/images/quip_document_component.png)
2. Give your new document a title, and click **Create**.
    
    ![The window includes a Title text field.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/anywhere_app/images/quip_document_component_new_document.png)
    
    Your new document appears in the Quip Document component.
    
    In the background, Salesforce links the document to the record. If the record also includes the Quip Associated Documents component, the document is listed there when the link is complete.

#### See Also

- [Considerations for Working with Embedded Documents](https://help.salesforce.com/s/articleView?id=xcloud.quip_sf_considerations_for_working_with_embedded_documents.htm&release=264.0.0&type=5 "You can generally work with an embedded document like any other document, and there are a few things to keep in mind.")