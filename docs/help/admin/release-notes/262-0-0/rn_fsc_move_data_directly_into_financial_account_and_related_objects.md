---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c7bae3c64cce3263fc36faec75433577430f8ddaac6d29d1b18e29e8f4a43aa4
title: Move Data Directly into Financial Account and Related Objects with Salesforce Integration User License
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_fsc_move_data_directly_into_financial_account_and_related_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_fsc_move_data_directly_into_financial_account_and_related_objects.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d18f70cb02cd29f647bb45b4365e504d7a9b72593ba734e235ac34075f4bd075
description: Move data from external systems directly into Financial Account and related objects via API without assigning additional Agentforce Financial Services licenses. Integration Users now have default Create, Read, Update, Delete, View All, and View All Fields permissions on the Financial Account Management Standard Objects.
products:
  - Cross Cloud
release: "262"
---
# Move Data Directly into Financial Account and Related Objects with Salesforce Integration User License

Move data from external systems directly into Financial Account and related objects via API without assigning additional Agentforce Financial Services licenses. Integration Users now have default Create, Read, Update, Delete, View All, and View All Fields permissions on the Financial Account Management Standard Objects.

**Where:** This change applies to Lightning Experience in Developer, Enterprise, and Unlimited editions.

**How:** To set up permissions for your integration user, update the user's assigned permission set license with the **Manage Financial Services Standard Objects via Integration User** system permission, and specify the required financial services object permissions in **Object Settings**. The permission set associated with the integration user must be the Salesforce API Integration license.

#### See Also

- [Enable Integration User Access to Financial Services Cloud Standard Objects](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_fam_integration_user_access.htm&language=en_US)