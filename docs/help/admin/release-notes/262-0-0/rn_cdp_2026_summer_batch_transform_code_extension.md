---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c800a33f2749e61ea41f46a419ae7ac3ca612e63190f4d27e4719792943edcec
title: Create Batch Data Transforms by Using Custom Code with Code Extension
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_cdp_2026_summer_batch_transform_code_extension.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_summer_batch_transform_code_extension.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 53a7f1f5c249d19395de6b16d3bfb65a1977847d3f59e08f5e97864f399b5c92
description: With code extension in Data 360, you can create batch data transforms using your custom Python code. If native batch data transforms don't meet your business requirements, use code extension to author, debug, and deploy your transform logic and then create batch data transforms that use the deployed logic.
products:
  - Cross Cloud
release: "262"
---
# Create Batch Data Transforms by Using Custom Code with Code Extension

With code extension in Data 360, you can create batch data transforms using your custom Python code. If native batch data transforms don't meet your business requirements, use code extension to author, debug, and deploy your transform logic and then create batch data transforms that use the deployed logic.

**Why:** Code extension gives you the flexibility to create batch data transforms using custom logic that the native visual transform builder doesn't support. For example, you need windowed percentiles on engagement data, such as email opens and site visits, and text similarity on lead notes to match your ideal customer profile. With Code Extension, you can create batch data transforms that use Python libraries, such as `scikit-learn` and `difflib`, in your custom transform logic to calculate windowed percentiles and text similarity.

**Where:** This change applies to Data 360 Enterprise, Performance, Developer, and Unlimited editions. Not available in Government Cloud.

**When:** This feature is available starting in May 2026.

**How:** In Data 360, on the Data Transforms tab, click **New**. Select **Create From Code Extension**, and click **Next**. Enter a name and API name for your batch transform, select your deployed code extension from the list, and then save.

#### See Also

- [_Salesforce Developer Help_: Invoke Custom Code by Creating a Batch Data Transform](https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/create-batch-transform.html)
- [_Salesforce Developer Help_: Code Extension in Data 360](https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/use-custom-code.html)