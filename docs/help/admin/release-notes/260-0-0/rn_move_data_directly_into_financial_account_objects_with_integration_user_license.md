---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6231c4c4b02a9fba2654c992a632445d8cb0c88c263862934accf77db15ad382
title: Move Data Directly into Financial Account and Related Objects with Salesforce Integration User License
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_move_data_directly_into_financial_account_objects_with_integration_user_license.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_move_data_directly_into_financial_account_objects_with_integration_user_license.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 863724f4ad9d33164b72fe998da473d6d271d5f57acb28b37bab09f92197563f
description: Move data from external systems directly into Financial Account and related objects via API without assigning additional Agentforce Financial Services licenses. Integration Users now have default Create, Read, Update, Delete, View All, and View All Fields permissions on the Financial Account Management Standard Objects.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Move Data Directly into Financial Account and Related Objects with Salesforce Integration User License

Move data from external systems directly into Financial Account and related objects via API without assigning additional Agentforce Financial Services licenses. Integration Users now have default Create, Read, Update, Delete, View All, and View All Fields permissions on the Financial Account Management Standard Objects.

**Where:** This change applies to Lightning Experience in Developer, Enterprise, and Unlimited editions.

**How:** Create a permission set with the Salesforce API Integration license, enable the Manage Financial Services Standard Object via Integration User system permission, and configure the required object access. Finally, assign the permission set to your integration user.