---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bad8609d0acd4113b207c516e7c947f67777ac1930f656b0282f104d86004349
title: Considerations for Deleting Leads
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/leads_del_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.leads_del_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a6ba75096d32d63e5428b7415af5b06d8b5fd04cc0b3a191ae4a11653d28dd73
description: Understand what happens to the records associated with the leads you delete individually or in bulk. Identify who can delete converted leads.
products:
  - Sales Cloud
release: "264"
---
# Considerations for Deleting Leads

Understand what happens to the records associated with the leads you delete individually or in bulk. Identify who can delete converted leads.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Starter</strong>, <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Pro Suite</strong>, and <strong>Developer</strong> Editions with Sales</td></tr></tbody></table>

- When you delete a lead, the lead record moves to the Recycle Bin. Associated notes, attachments, and activities are deleted along with the lead. If you restore the lead, any associated notes, attachments, and activities are also restored.
- Users without the View Converted Leads permission can delete converted leads via the public API or tools that use the public API.
- When deleting converted leads in bulk using Mass Delete Records available in Setup or using Data Loader, set the converted criteria to equals 1 to indicate converted leads.

#### See Also

- [Delete Multiple Records and Reports](https://help.salesforce.com/s/articleView?id=xcloud.admin_massdelete.htm&language=en_US)
- [Insert, Update, or Delete Data Using Data Loader](https://developer.salesforce.com/docs/atlas.en-us.dataLoader.meta/dataLoader/inserting_updating_or_deleting_data.htm)