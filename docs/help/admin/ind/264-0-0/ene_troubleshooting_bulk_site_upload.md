---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9333d78e4494ec4820c1ff600df9802f984226de4f63b45459457b259f2e5ea7
title: Troubleshooting Bulk Site Upload
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/ene_troubleshooting_bulk_site_upload.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.ene_troubleshooting_bulk_site_upload.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d8ba214ee9a4591ce264eff23ea077fc1b54f9151b731ab4c330f533389fbf5a
description: Troubleshoot common errors related to the automatic mapping feature, upload notifications, and CSV data failures.
products:
  - Energy and Utilities
release: "264"
---
# Troubleshooting Bulk Site Upload

Troubleshoot common errors related to the automatic mapping feature, upload notifications, and CSV data failures.

## Automatic Mapping Feature Isn’t Working

Ensure the CSV column headers match the OPR entity field API names exactly for the feature to function.

The Automap feature automatically maps the CSV column headers with the OPR entity fields in the mapping page of the Bulk Site Upload Flow. For this feature to work correctly, make sure the CSV column headers match exactly with the OPR entity field API names, not the field labels.

## Missing Bulk Upload Notification

Track the import progress via the App Launcher to confirm completion if the notification doesn’t appear.

When the Bulk Import process is started, you can track the progress through the **App Launcher** by s electing the **CSV File Import** tab. After the upload and import process, you’ll also receive a notification in the org.

## Upload Fails Due to CSV Data Issues

Identify the cause of the failure by reviewing the results file or checking the workflow service status.

If the upload fails due to an issue with CSV data, you can download the failureResults.csv file by clicking the notification. Correct the data in the CSV file or the org according to the error message in the file and restart the bulk upload process. The failureResults.csv file is also available under the **CSV File Import** tab. If the file is not available, the issue might be due to the underlying DPE job for the Import process. You can check the status in **Setup** under **Monitor Workflow Services**. The name of the DPE job is **BATCH\_CALC\_DEFN**. Usually, this indicates a platform issue.