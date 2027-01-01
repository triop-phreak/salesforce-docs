---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 64b59b8f099bb68a52e4f47946ab0cea5717abc453b71eecec5be647f4f07b5f
title: Add an Existing Document
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/quip_sf_add_an_existing_document.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.quip_sf_add_an_existing_document.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 72c97e1c4b7ac4ac1c1549e877457a0495aa6fa4966b7f468d90911626a295a3
description: Search for or provide the link to an existing Quip document to link it to a Salesforce record.
products:
  - Quip
  - Cross Cloud
release: "264"
---
# Add an Existing Document

Search for or provide the link to an existing Quip document to link it to a Salesforce record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

You can add a document to the Quip Document component only if your admin configured the component to let you do so.

1. In the Quip Document component, click **Choose Document**.
    
    ![Before you embed a document, the Quip Document component includes three buttons: Choose Document, New Document, and Open Template Library.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/anywhere_app/images/quip_document_component.png)
2. Search for your document, or provide the URL to it in the Add By URL tab.
    
    ![The window includes a Search tab with a search bar and an Add by URL tab with a text field.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/anywhere_app/images/quip_document_component_choose_document.png)
3. Click **Update**.
    
    The document appears in the Quip Document component.
    
    In the background, Salesforce links the document to the record. If the record also includes the Quip Associated Documents component, the document is listed there when the link is complete.

#### See Also

- [Considerations for Working with Embedded Documents](https://help.salesforce.com/s/articleView?id=xcloud.quip_sf_considerations_for_working_with_embedded_documents.htm&release=264.0.0&type=5 "You can generally work with an embedded document like any other document, and there are a few things to keep in mind.")