---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 51a69f60d91c9bbe3dd85350d22d10207ee844f51c2d578684f483555e3511c4
title: Create a Custom Setting for Named Credentials
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_create_a_custom_setting_for_named_credentials.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_create_a_custom_setting_for_named_credentials.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 81b6c173dcc76c4342bc53ff40763c854545eaaf6628088df40bea56442cf84c
description: This configuration is for the named credential that Vlocity uses to create the content distribution. To create a custom setting for your named credentials, complete the following.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Create a Custom Setting for Named Credentials

This configuration is for the named credential that Vlocity uses to create the content distribution. To create a custom setting for your named credentials, complete the following.

1. In Setup, in the Quick Find box, enter **Custom**.
2. Click **Custom Settings**.
3. Click **Manage** next to **Contract Management Configuration Setup**.
4. Click **New**.
5. In the **Name** field, enter **NamedCredentialForGuestUser**.
6. In the **Setup Value** field, enter the name of the named credential (Example: ContentDistributionsForGuest).
7. Click **Save**.