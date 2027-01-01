---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7a0e465d42e301ebbdeb9d21302074745944fafe31745f0de41234645e54a5c6
title: Assessment Staged Data Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_df_data_capture_assmt_staged_data_record.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_df_data_capture_assmt_staged_data_record.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0706e21260f4b6fb6cb07844f22d784d2026bbec0d2943fc921e49f7f348f7be
description: The assessment staged data record holds form responses until they're validated, so you can review and correct errors before the final records are created.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Assessment Staged Data Records

The assessment staged data record holds form responses until they're validated, so you can review and correct errors before the final records are created.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in orgs where Field Service and Discovery Framework are enabled.</td></tr></tbody></table>

When mobile workers submit a Data Capture form in the Field Service mobile app, the form responses are first saved in an assessment staged data record. This record holds the responses until they're validated. If the responses are valid, Salesforce automatically creates the final assessment and assessment question response records. If any response contains errors, the final records aren't created, and you review, validate, and edit the incorrect responses in the assessment staged data record. The assessment staged data record checks for simple errors, such as text in number fields and missing responses. It also makes sure that date and time fields follow the ISO format.

The entire set of responses is stored in a structured JSON format, so you can find errors without searching through all the data.

The assessment staged data record includes these fields:

- **Dynamic Data Capture** — Shows the form that's associated with the assessment staged data.
- **Response** — Stores the responses to the assessment questions, in JSON format.
- **Response Processing Status** — Indicates the status of response processing and the creation of the assessment and its related records.
- **Response Processing Error** — Shows the errors encountered when the question responses were processed.

For example, if the Response Processing Error field indicates that a date was entered in a non-ISO format, update the date to the ISO format and save the assessment staged data record. After the updated data is validated, Salesforce creates the final assessment and its related records.