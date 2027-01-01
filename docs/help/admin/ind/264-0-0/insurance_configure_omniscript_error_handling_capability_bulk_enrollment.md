---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1063edfa3e50b2d68381926f9336fe90824e28ee4b8bf1a737e98ec9e85534ca
title: Download the Bulk Enrollment Configuration Solution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_configure_omniscript_error_handling_capability_bulk_enrollment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_configure_omniscript_error_handling_capability_bulk_enrollment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b196ecd73b460c5dab073240b40dbf8f80b94bef2dc9a4e04dd89eeaa7c3f142
description: Before you configure the OmniScript and error handling for bulk enrollment and new hire enrollment processes, download the custom solution that's available as a static resource.
products:
  - Insurance
release: "264"
---
# Download the Bulk Enrollment Configuration Solution

Before you configure the OmniScript and error handling for bulk enrollment and new hire enrollment processes, download the custom solution that's available as a static resource.

The solution includes:

- An OmniScript that walks users through uploading census data for Group Benefits enrollments and that creates the related objects in the Salesforce data model.
- An Apex class to generate the error CSV file, store the `asyncBulkRequestId` in the insurance contract, and check if the enrollment request has any failed jobs.
- A FlexCard to generate the error CSV file for failed jobs.

1. From Setup, in the Quick Find box, enter Static Resources and select **Static Resources**.
2. Click **LargeGroupEnrollment\_Artifacts**.
3. To download the file, click **View file**.
4. When downloaded, extract its contents.