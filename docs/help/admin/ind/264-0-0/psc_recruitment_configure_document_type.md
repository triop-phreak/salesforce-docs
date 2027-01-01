---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a3f5d7d96a46f5682cc6a666609da351ede40e3c04b92331ee56095d60c8f920
title: Configure a Document Type for Application Documents
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_recruitment_configure_document_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_configure_document_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e8ab43d467a6a0c5c22daa14309decaff22b27e269a857b5af5ba48b65e1d0e5
description: Create a Document Type that classifies files uploaded to a Document Checklist Item record. Match the API name in the resume upload component.
products:
  - Public Sector
release: "264"
---
# Configure a Document Type for Application Documents

Create a Document Type that classifies files uploaded to a Document Checklist Item record. Match the API name in the resume upload component.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

1. From Setup, in the Quick Find box, enter Document Type, and then select **Document Type** under Document Checklist.
2. Click **New Document Type**.
3. Enter these values.
    1. For Label, enter Resume.
    2. For Name (API Name), enter Resume.
    3. Turn on **Is Active**.
4. Click **Save**.