---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6b5a1d480b453c359a00f07048ea4f7712158377820981537b03a606053abd17
title: Upgrade of Extended Context Definitions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_cloud_upgrade_of_extended_context_definitions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_cloud_upgrade_of_extended_context_definitions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 336177878e6e3110e7f423dd477f3de385431dc74d809e3f43229a59cad6599b
description: When extended context definitions don’t work accurately after your Salesforce org upgrades to the Winter ’27 version, it’s because the automatic upgrade of context definition wasn’t completed. During an automatic upgrade, custom artifacts in extended context definitions could conflict with that in a standard context definition.
products:
  - Revenue Cloud
release: "264"
---
# Upgrade of Extended Context Definitions

When extended context definitions don’t work accurately after your Salesforce org upgrades to the Winter ’27 version, it’s because the automatic upgrade of context definition wasn’t completed. During an automatic upgrade, custom artifacts in extended context definitions could conflict with that in a standard context definition.

To fix this issue and complete the sync, click **Sync Now** on the Custom Definitions tab of the Context Definition page to complete the sync process.

Here are other scenarios where the auto-sync for extended context definitions fails, along with the recommended workaround solutions.

- The auto-sync process for an extended context definition will fail if the user running it lacks the necessary permissions to copy records. To resolve this issue, an administrator with Context Service Admin permissions must run the process instead. The administrator can complete the sync by clicking **Sync Now** for the selected extended context definition.
- If you encounter an error indicating that the maximum limits for attributes and nodes have been exceeded, you will be unable to add new ones. To resolve this issue, you can either delete unused nodes and attributes to free up space, or contact Salesforce support for assistance.
- If you’ve got corrupted context definitions due to invalid mapping records, we recommend reaching out to Salesforce support for help.