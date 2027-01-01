---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 31ad04fa3691ba0959bd848e2f45e881c91a46b7caf33dd30570bc2ed394cefb
title: Prospect Import Errors
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_prospect_import_errors.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_prospect_import_errors.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 895bb4d1b676facf7727398d8a9a3ab3e6498ff5e15c923b45c478b0c4627ed3
description: When your prospect import has errors, the import confirmation email includes a link to the import error CSV. Prospects with errors aren’t imported or updated, so use this report to fix errors and then reimport the prospects.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Prospect Import Errors

When your prospect import has errors, the import confirmation email includes a link to the import error CSV. Prospects with errors aren’t imported or updated, so use this report to fix errors and then reimport the prospects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

## Error Type Definitions

 
| Error Type | Definition |
| --- | --- |
| Archived Prospects | Archived prospects aren’t imported unless **Undelete matching prospects found in the recycle bin during this import** is selected in the import wizard. |
| Invalid Email | The email address is invalid. |
| Field Validation Failure | The imported field value doesn’t match the predefined field values. |
| Email not Allowed | The email address isn’t allowed. Account Engagement rejects spammy and role-based email addresses on import because they’re likely to cause spam complaints and blocklisting. |
| Invalid According to Policy: Policy Expired | The time on your computer is incorrect. We recommend that you update your computer time using a resource like www.time.gov. |
| You are not authorized to modify this prospect | The prospect isn’t assigned to the user performing the import, and the user doesn’t have the View Prospects Not Assigned to Self permission. |