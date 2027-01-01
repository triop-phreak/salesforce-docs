---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e20acf400852dfec700573ccc7a1285b271ae6ece015479e29ba9159642b8153
title: Assessment Staged Data Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_df_data_capture_assmt_staged_data_record.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_df_data_capture_assmt_staged_data_record.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7d94bfa319c247e97a758bdb8cf1e55c769573e5d1a6b2770cd7d1dc277c7e09
description: Verify and correct errors in form responses by using the assessment staged data record.
products:
  - Field Service
release: "264"
---
# Assessment Staged Data Records

Verify and correct errors in form responses by using the assessment staged data record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions where Field Service, Discovery Framework, Discovery Framework Import or Export, and Discovery Framework Data Capture Flow are enabled</td></tr></tbody></table>

When your mobile workers submit a Discovery Framework Data Capture form on the Field Service mobile app, the form responses are first saved in an assessment staged data record. This record holds the responses until they are validated. If the responses are valid, Salesforce automatically creates the final assessment and assessment question response records. If any form response contains errors, final records aren’t created. You can review, validate, and edit the incorrect responses in the assessment staged data record. The assessment staged data record checks for simple errors, such as text in number fields and missing responses to any assessment questions. It also makes sure that the date and time fields follow the ISO format.

The entire set of responses is stored in a structured JSON format to help you identify errors easily without searching through all the data. Here’s a sample assessment staged data record.

![Assessment staged data record](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/mfs_df_data_capture_assessment_staged_data_record.png)

The Dynamic Data Capture field (1) shows the form that’s associated with the assessment staged data. The Response field (2) stores the responses to the assessment questions that users submit, in JSON format. The Response Processing Status field (3) indicates the status of the processing of question responses, and the creation of the assessment and its related records. The Response Processing Error field (4) shows the errors encountered when the question responses were processed.

In the sample assessment staged data record, the Response Processing Error field indicates that a date was entered in a non-ISO format for an assessment question.To fix this error, update the date to the ISO format and save the assessment staged data record. After the updated data is validated, Salesforce creates the final assessment and its related records.