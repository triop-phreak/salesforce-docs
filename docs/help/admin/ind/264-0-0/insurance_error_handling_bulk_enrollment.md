---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 088953060f6cd796d3500c23de8fbd1b5833f98f17d176936721ea5b4d1bbb85
title: Error Handling for Bulk Enrollment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_error_handling_bulk_enrollment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_error_handling_bulk_enrollment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 20813aa21df88764e7d4cc1de9f7c789ffd0784277ca1d732297201670ad4401
description: During the bulk enrollment process, errors may occur during a CSV file upload or because of missing or inaccurate data processes by asynchronous enrollment job. Get notified when the enrollment is completed and receive a list of errors if enrollment couldn't be completed.
products:
  - Insurance
release: "264"
---
# Error Handling for Bulk Enrollment

During the bulk enrollment process, errors may occur during a CSV file upload or because of missing or inaccurate data processes by asynchronous enrollment job. Get notified when the enrollment is completed and receive a list of errors if enrollment couldn't be completed.

## Errors During a CSV File Upload

If the uploaded CSV file contains data errors, you receive an error message. In the downloaded CSV file, review and correct the errors. If you skip this step, members with errors aren't enrolled.

![Error message during a CSV file upload](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/e/error_nh.png)

After you fix the errors, upload the CSV file again, and then click **Enroll**.

## Errors After Asynchronous Jobs are Completed

Quickly generate and view a list of enrollment request errors for large groups with the click of a button.

![Notification that enrollment couldn't be completed](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/j-l/lge_notification.png)

After an enrollment request completes with errors, generate an Error CSV file by clicking **Generate Error CSV**. A CSV file summarizing the errors is created and attached to the Account page in the Notes & Attachments related list.

The CSV file name format (AccountName)\_ + (InsuranceEnrollmentRequestId)\_ + (CSV generation time) helps users locate and correct issues more easily. The file name uniquely identifies the account and enrollment request associated with the errors.

Fix the errors in the CSV file. Upload the file again and click **Enroll**. The other way to fix the errors is to click the action menu for the member with errors to fix, and then select **Edit Member**. Make necessary changes to fix the errors, and then click **Enroll**.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_important.png)

Important System administrators must not use [Submit Failed Records](https://help.salesforce.com/s/articleview?id=ind.task_submit_failed_records.htm&type=5) to retry the failed records.

## See Also

- [Set up Error Handling for Bulk Enrollment](https://help.salesforce.com/s/articleView?id=ind.insurance_set_up_error_handling_capability_bulk_enrollment.htm&release=264.0.0&type=5 "Get notified if any errors occur during a CSV file upload and when completed asynchronous jobs identify missing or incomplete data.")