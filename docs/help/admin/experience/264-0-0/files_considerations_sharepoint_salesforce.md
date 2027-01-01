---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e305b0bb94cb2b316a61fd1e1516f56c4985a652eb11ab33555842372dc3495e
title: Considerations for Person or Group Between SharePoint and Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/files_considerations_sharepoint_salesforce.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.files_considerations_sharepoint_salesforce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 812227ea373e85290c094f71fbaaeb9d90cfb8e9995c29c0bae1f2d7f3d23dae
description: Note the limitations of two data type fields when using SharePoint Online and Salesforce.
products:
  - Experiences
release: "264"
---
# Considerations for Person or Group Between SharePoint and Salesforce

Note the limitations of two data type fields when using SharePoint Online and Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

- The SharePoint Online “Lookup (multi-select)” data type with text
- The SharePoint Online “Person or Group” data type with indirect lookup data

If you use these data type columns in SharePoint Online, the column values from SharePoint are not returned to Salesforce.