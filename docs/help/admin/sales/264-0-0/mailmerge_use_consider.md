---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8e94891584a79063710ce544f6108a645f54eb3d1f2f19c06c263c464bccb56a
title: Considerations for Using Extended Mail Merge
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/mailmerge_use_consider.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.mailmerge_use_consider.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8d9d50d83eb4f4dae986ee766780c0aeaca373232e2c7a46aa2fb7ef87468767
description: Consider these items when using Extended Mail Merge to generate Microsoft Word mail merge documents.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Considerations for Using Extended Mail Merge

Consider these items when using Extended Mail Merge to generate Microsoft Word mail merge documents.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic (not available in all orgs)</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions except <strong>Starter Suite</strong> Edition</td></tr></tbody></table>

- Extended Mail Merge supports Microsoft Word 2007.
- Extended Mail Merge doesn’t support templates saved in .dotx file formats.
- Mail merge documents give you access only to the fields that are accessible to you via your page layout and field-level security settings.
- Extended mail merge doesn’t support formatting from rich text area fields.
- Using Extended mail merge from a record detail page doesn’t trigger standard workflow and validation rules for that record.
- When making mass mail merges, you can merge documents for up to 1,000 records at one time.
- A mail merge template can be up to 1 MB.
- For mass mail merges, the number of selected records multiplied by the combined sizes of the selected mail merge templates can’t be larger than 50 MB.
- When you preview a mail merge document, you see only the template. The preview doesn’t populate merge fields with your data because there’s no record detail available to the preview template.