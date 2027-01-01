---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ae13b0a46d1ebd066e2986520adc55bc93cb0f1a5ed37181be979fe2e47c2f4d
title: Integration User for Salesforce Files
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/create_sf_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.create_sf_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ce8239dfbfc29bbeed15ad56b3094ffbc7f1443400cfcd9a5dfdc6ea6bd1c359
description: Create an integration user that searches for documents on Salesforce Files and syncs Salesforce Files with the Einstein Relationship Insights-enabled org.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Integration User for Salesforce Files

Create an integration user that searches for documents on Salesforce Files and syncs Salesforce Files with the Einstein Relationship Insights-enabled org.

Add a user as an integration user by following the standard process to set up a user. See [Add a Single User](https://help.salesforce.com/s/articleView?id=platform.adding_new_users.htm&type=5&language=en_US)

Following best practices, dedicate this integration user to this one purpose. Don’t use it for another integration. To restrict this user’s permission to API only access, we recommend using the Salesforce Integration user license and Salesforce API Only System Integrations profile for this user. Assign the Salesforce API Integration permission set license or other permission set license and create permission sets for this user based on your needs. For more information about the Salesforce Integration user license, see [Give Integration Users API Only Access](https://help.salesforce.com/s/articleView?id=platform.integration_user.htm&type=5&language=en_US).