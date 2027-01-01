---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 91944b015c5d8c9212dc25568e5cdcdcd1f872725258da0e595452d7ff91fbd8
title: Error Handling for Bulk Enrollment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_enrollment_error_handle.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_enrollment_error_handle.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 72975c1c5ebde463c8cdec7f05273f8ffecac3b519712f956dc81b54de0dd7b3
description: During the bulk enrollment process, errors may occur during a CSV file upload or because of missing or inaccurate data processes by asynchronous enrollment job. Get notified when the enrollment is completed and receive a list of errors if enrollment couldn't be completed.
products:
  - Insurance
release: "264"
---
# Error Handling for Bulk Enrollment

During the bulk enrollment process, errors may occur during a CSV file upload or because of missing or inaccurate data processes by asynchronous enrollment job. Get notified when the enrollment is completed and receive a list of errors if enrollment couldn't be completed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

## Errors During a CSV File Upload

If the uploaded CSV file contains data errors, you receive an error message. In the downloaded CSV file, review and correct the errors. If you skip this step, members with errors aren't enrolled.

After you fix the errors, upload the CSV file again, and then click **Enroll**.

## Errors After Asynchronous Jobs are Completed

Quickly generate and view a list of enrollment request errors for large groups with the click of a button.

After an enrollment request completes with errors, you’ll be notified through a notification. Click the notification message under the Notifications icon. A CSV file summarizing the errors is created and attached to the Group Census page in the Files related list.

The CSV file name format (AccountName)\_ + (InsuranceEnrollmentRequestId)\_ + (CSV generation time) helps users locate and correct issues more easily. The file name uniquely identifies the account and enrollment request associated with the errors.

Fix the errors in the CSV file. Upload the file again and click **Enroll**. The other way to fix the errors is to click the action menu for the member with errors to fix, and then select **Edit Member**. Make necessary changes to fix the errors, and then click **Enroll**.

For errors specific to automated plan assignment, such as multiple eligible plans for a category or an invalid override type, see [Automated Plan Assignment Errors](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_auto_plan_errors.htm&release=264.0.0&type=5 "Errors in automated plan assignment occur when the contract has multiple eligible plans for a category, when dependent plan selections are invalid, or when required member data is missing.").

#### See Also

- [Bulk Enrollment Errors](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_bulk_enrollment_errors.htm&release=264.0.0&type=5 "The most common errors in asynchronous census enrollment occur because of incorrect or incomplete input in the census. But flow configuration and exceptions can also cause asynchronous rating errors. The batch job status can help you locate where in the enrollment process an error happened.")
- [Automated Plan Assignment Errors](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_auto_plan_errors.htm&release=264.0.0&type=5 "Errors in automated plan assignment occur when the contract has multiple eligible plans for a category, when dependent plan selections are invalid, or when required member data is missing.")