---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 77460978a98d0eb74ac2b9de2894f0cb4dda3d8a5f900e1a004dfe4d0387b530
title: Lead Capture Error Detail View in Marketing Cloud Advertising
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_ads_lead_capture_error_detail_view.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_ads_lead_capture_error_detail_view.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 73224193e3ddc39f5ad0fc48fba0cb3be0d29e3fa0aef3814a8f3b50744640f5
description: For visibility and control over failed leads in a lead task, refer to the Lead Capture Error Detail View. Details include failed lead IDs, an error description, error details as it relates to the associated lead form and the lead failure date. You can use this information to resolve formatting and other errors quickly to retry the leads or ignore unqualified leads. Marketing Cloud Advertising retains leads for 30 days.
products:
  - Marketing
  - Marketing Cloud Advertising
release: "264"
---
# Lead Capture Error Detail View in Marketing Cloud Advertising

For visibility and control over failed leads in a lead task, refer to the Lead Capture Error Detail View. Details include failed lead IDs, an error description, error details as it relates to the associated lead form and the lead failure date. You can use this information to resolve formatting and other errors quickly to retry the leads or ignore unqualified leads. Marketing Cloud Advertising retains leads for 30 days.

The table view contains these fields and you can use these buttons also:

  
| Name | Type | Description |
| --- | --- | --- |
| Lead ID | Column | Unique network ID associated with an individual lead. |
| Error | Column | Description of failed lead error. |
| Details | Column | Additional error details, including lead form fields for further troubleshooting (if applicable). |
| Failed Date | Column | Date the lead failed. |
| Clear Leads | Button | To clear the lead task, select the specific lead and click **Clear Leads** |
| Retry All Leads | Button | To retry all the leads, click **Retry All Leads** |