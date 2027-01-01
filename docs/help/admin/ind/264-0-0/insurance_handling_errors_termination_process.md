---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 06867e334216140299c18507d963218c12f7ad3dadec76cfb7a13b4209a133e6
title: Error Handling for the Termination Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_handling_errors_termination_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_handling_errors_termination_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f3ad7132667d5eec2c4615fa9ae76f4b35d6c0afa22fc23aabd946f7ae3cdab3
description: During the termination process, errors may occur during a CSV file upload or because of missing or inaccurate data processes by asynchronous enrollment job. Get notified when the termination is completed, and receive a list of errors if termination couldn't be completed.
products:
  - Insurance
release: "264"
---
# Error Handling for the Termination Process

During the termination process, errors may occur during a CSV file upload or because of missing or inaccurate data processes by asynchronous enrollment job. Get notified when the termination is completed, and receive a list of errors if termination couldn't be completed.

## Errors During Uploading a CSV file

When there are any data errors in the uploaded CSV file, you’ll receive an error message.

![Error message for a Bulk Terminate Members process with a download link.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/a/bulk_terminate_error.png)

Click **Download File**. In the downloaded CSV file, review and correct the errors. If you skip this step, members with errors aren't terminated.

After you fix the errors, upload the CSV file again, and then click **Bulk Terminate Members**. When the termination process is completed, you receive a notification message.

## Errors After the Asynchronous Termination Jobs are Completed

After asynchronous termination jobs are completed, view notifications about the status of all the jobs.

![List of notifications for all completed jobs](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/a/bulk_termination_notification_bell.png)

Click the notification message to navigate to access the relevant Insurance Async Bulk Request object page. Click the **Related** tab to view all the policy IDs and respective error descriptions for terminations that weren't processed. Fix the errors and then run the termination request again.