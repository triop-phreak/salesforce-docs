---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0651fce2b78a0891234a91ad8ff39087f8c3768742005337896d815b03d7c082
title: Field Handling for Cloning Campaigns with Related Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/campaigns_clone_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.campaigns_clone_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8bd9fbf90907e1b09b5a2390ea32238b070ac01ba3fe65c6d844d34e3fef1b3f
description: The Clone with Related operation saves campaign field values and relationships to available asset records. Some fields are altered during the clone process, such as the new campaign and asset IDs. Some fields can’t be duplicated, and appear blank on the new campaign or asset records.
products:
  - Sales Cloud
release: "264"
---
# Field Handling for Cloning Campaigns with Related Records

The Clone with Related operation saves campaign field values and relationships to available asset records. Some fields are altered during the clone process, such as the new campaign and asset IDs. Some fields can’t be duplicated, and appear blank on the new campaign or asset records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Usually, fields on a cloned asset record are copied to the new campaign 1:1. However, some records handle certain fields differently in the cloned asset records, which are noted in this table.

  
| Field | What Appears in the Cloned Record | Affected Records |
| --- | --- | --- |
| Name | Formatted as “Old Record Name + Date\_Time” | All |
| Campaign | Cloned campaign ID | All |
| Created At | Time when clone operation created the campaign | All |
| Updated At | Time when clone operation created the campaign | All |
| Created By | User who initiated clone operation | All |
| Updated By | User who initiated clone operation | All |
| Archive Date | This field is blank | All |
| Bitly URL | This field is blank | Landing pages, custom redirects, files |
| Vanity URL | This field is blank | Landing pages, custom redirects, files |
| Other content fields | URL strings are replaced with the URL of the cloned records, using the primary domain used with Account Engagement | Landing pages, forms, form handlers, custom redirects, files |
| Form | Cloned form ID | Landing pages only |