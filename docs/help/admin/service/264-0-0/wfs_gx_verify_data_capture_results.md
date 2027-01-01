---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 427b3cd78e68435aeb767eeed72606beec3190db1eb0383907217ae5d7fd0667
title: Verify Data Capture Results After a Guided Experience Syncs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_gx_verify_data_capture_results.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_gx_verify_data_capture_results.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f841ebf5d3a5df0b467241ff89ddf8fd74cd484414f9dfe976dc8601a1b7c5fa
description: After an inspector's device syncs for a guided experience in Workforce Scheduling, check that the inspector's Data Capture responses were processed into assessment records and that the right regulatory code violations were created. Fix any responses that didn't process.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Verify Data Capture Results After a Guided Experience Syncs

After an inspector's device syncs for a guided experience in Workforce Scheduling, check that the inspector's Data Capture responses were processed into assessment records and that the right regulatory code violations were created. Fix any responses that didn't process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with: Workforce Scheduling</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To access the Field Service mobile app, users need the Field Service Mobile user license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d20747e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20747e62 ">To view and edit assessment staged data records:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20747e62 ">See Assessment Staged Data Records</td>
          </tr>
        </tbody>
      </table>

Data Capture forms require Data Capture setup. See [Capture Data by Using Forms in the Field Service Mobile App](https://help.salesforce.com/s/articleView?id=service.wfs_data_capture_about.htm&release=264.0.0&type=5 "Data Capture creates dynamic forms that work online or offline in the Field Service mobile app. Build forms from reusable assessment questions that follow conditional logic, tailoring questions based on how a mobile worker answers earlier questions. With auto-save, mobile workers can navigate away from a form, and even close the app, without losing their work.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/images/icon_note.png)

Note Data Capture supports up to 2,000 records per data operation. For mobile stability, keep each operation to 250 records or fewer. For inspections that generate many violations, keep each submission within this guideline. See [Data Capture Limitations and Guidelines](https://help.salesforce.com/s/articleView?id=service.wfs_data_capture_limitations.htm&release=264.0.0&type=5 "Data Capture has limitations and guidelines for offline data operations, performance, high-volume inspections, and permissions.").

Before you begin, make sure that the inspector's device has synced since the inspector submitted the forms.

Data Capture responses aren't processed on the device. After the device syncs, Salesforce checks the responses in an assessment staged data record. If they're valid, Salesforce creates the assessment and assessment question response records, and a Regulatory Code Violation record for each question with a violating compliance status. If they aren't valid, you review and fix them in the staged data record. The inspector doesn't see violations during the job. See [Assessment Staged Data Records](https://help.salesforce.com/s/articleView?id=service.wfs_df_data_capture_assmt_staged_data_record.htm&release=264.0.0&type=5 "The assessment staged data record holds form responses until they're validated, so you can review and correct errors before the final records are created.") and [Regulatory Compliance and Automated Violations](https://help.salesforce.com/s/articleView?id=service.wfs_df_data_capture_regulatory_compliance.htm&release=264.0.0&type=5 "For regulatory inspections, Data Capture forms check work against regulatory codes, capture a compliance status for each question, and generate Regulatory Code Violation records automatically when a response is noncompliant.").

1. Find the assessment staged data record for the inspection. Open a list view or report of assessment staged data records, and find the record for the form that the inspector submitted. To find failed records quickly, filter on Response Processing Status.
2. Check the Response Processing Status field. If the responses were processed, continue to the next step. If processing failed, the Response Processing Error field describes the problem. Common problems include text in a number field, a missing response, and a date that isn't in ISO format.
3. If processing failed, correct the responses.
    1. Read the Response Processing Error field.
    2. Edit the Response field, which stores the inspector's responses in JSON format, and fix the value that caused the error. For example, change a date that isn't in ISO format to the ISO format (YYYY-MM-DD).
    3. Save the record. After the updated data is validated, Salesforce creates the final assessment and its related records.
4. Confirm that the assessment and assessment question response records were created for the form. Compare the assessment question responses with what the inspector recorded, such as the compliance status set on each checklist question.
5. Confirm the regulatory code violations. If a violation is missing or is for the wrong code, check how the question is linked to regulatory codes in the Data Capture form. See [Set Up Regulatory Compliance and Automated Violations](https://help.salesforce.com/s/articleView?id=service.wfs_df_data_capture_regulatory_compliance_setup.htm&release=264.0.0&type=5 "Create the regulatory codes your inspections check against, define the compliance statuses that represent a failure, and associate codes with questions. Inspections then generate Regulatory Code Violation records automatically.").
    1. For each question that the inspector marked with a violating compliance status, check that a Regulatory Code Violation record exists and that it's for the regulatory code linked to that question.
    2. For questions that the inspector marked compliant, check that no violation was created.
6. Follow up on the violations in the back office. In this example, notices of violation are issued in the back office, based on the Regulatory Code Violation records.

The inspection's responses are stored in assessment records, and each noncompliant answer has a matching regulatory code violation.

If inspectors' responses repeatedly fail to process, see [Troubleshoot Guided Experience for Workforce Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_gx_troubleshoot.htm&release=264.0.0&type=5 "Fix common Guided Experience problems on Workforce Scheduling visits, such as a visit that opens its Details and Related tabs instead of Job Home, or a card that is empty. Each entry names who can check and fix the problem. Admins check setup, and you can pass the mobile worker steps on to the mobile worker.").