---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7c99f8496c99233916263ff1651e8c934e06fe55ed510c8b9f2bcbf1e0df23a3
title: Add the Server-Side Document Generation Setting for Omnistudio
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_setup_create_document_generation_setting_for_omnistudio_document_generation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_setup_create_document_generation_setting_for_omnistudio_document_generation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 06e692c8875e7eba5fddcdf4bb99f06569ce69936e9fdc891c887580bc02000c
description: You can set up the default mechanism for document generation on the server side. Server-side document generation is an asynchronous process that supports large volumes and batch generation.
products:
  - Net Zero
release: "264"
---
# Add the Server-Side Document Generation Setting for Omnistudio

You can set up the default mechanism for document generation on the server side. Server-side document generation is an asynchronous process that supports large volumes and batch generation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

1. From Setup, in the Quick Find box, enter Document Generation, and then select **Document Generation Setting**.
2. Click **New**.
3. For Label, enter DocumentGenerationSetting.
4. For Document Template Library Name, enter DocGenDocumentTemplateLibrary.
5. For Preview Type, select **PDF**.
6. Select **ServerSide Docgen Enabled**.
7. Click **Create**.