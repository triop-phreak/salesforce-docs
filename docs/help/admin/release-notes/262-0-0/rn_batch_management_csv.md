---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 429f85c6a9fbb4aabf11d938be6d939c1e13e5063b3856f0d9f06347e85fa9cf
title: Process Record Updates at Scale with CSV Upload
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_batch_management_csv.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_batch_management_csv.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a32e8679562382bd07c51f52842428db2c502f146ee6f0e065bd294bf60dabdb
description: Handle large-scale record updates by uploading a CSV file of unique identifiers directly to a batch job. Bypass traditional database query limits by using asynchronous processing to handle up to 50,000 records per upload without complex filter logic.
products:
  - Cross Cloud
release: "262"
---
# Process Record Updates at Scale with CSV Upload

Handle large-scale record updates by uploading a CSV file of unique identifiers directly to a batch job. Bypass traditional database query limits by using asynchronous processing to handle up to 50,000 records per upload without complex filter logic.

**Where:** This change applies to Lightning Experience in Professional, Enterprise, Unlimited, and Developer editions where Batch Management is available.

**Why:** Replace the need for predefined database queries with a direct file-based approach for adhoc tasks. For example, if a vendor provides a spreadsheet of 20,000 assets that require a status update, upload that CSV directly to the batch job. The file upload restricts processing to specific records listed.

**How:** Select the **Use records from a file** option when creating a Batch Job. In your flow, pass the CSV's Content Document ID into the automatically exposed contentDocumentId attribute in the Batch Management invocable action to trigger the run.