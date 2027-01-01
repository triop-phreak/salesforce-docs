---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 54e22cf2dab08a6328eb3d3965bf7ac2a1ec5d0d44f986356a0977c8ead4ba53
title: Retrieve and Update Information
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/security/restriction-rules/guides/restriction-rules/quickstart/restriction-rules-quickstart-metadata-calls.md
canonical_url: https://developer.salesforce.com/docs/platform/restriction-rules/guide/restriction-rules-quickstart-metadata-calls.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 56390a43e55abe4f8d2bea76e6e8fcaf7f202288f48b487bc5eedb28fbcd4a9d
products:
  - Security
---

# Retrieve and Update Information

Use the deploy() and retrieve() calls to move metadata (XML files) between a Salesforce organization and a local file system.

|Required Editions|
|-----------------|
|Available in: Lightning Experience in **Enterprise**, **Performance**, **Unlimited**, and **Developer** Editions|

For more information, see [Deploying and Retrieving Metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based.htm) in the Metadata API Developer Guide.

If you include Salesforce org IDs in your `userCriteria` or `recordCriteria` fields, you must modify these IDs before deploying to the target org if different from the org where the restriction rules were retrieved.

**note:** We recommend that you don’t update the value of `targetEntity` after the restriction rule is created. Instead, delete the restriction rule and create another one with the correct values.

