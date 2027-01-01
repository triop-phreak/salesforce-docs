---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 89a71599499d93b9d830ad7c752652e2fbb2f8d28ec57263449f5be00afce9dd
title: Set Up Azure SCIM Provisioning
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/platform_o_scim_azure_provisioning.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.platform_o_scim_azure_provisioning.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 52b9890d02fe0b290ddaa027230c66e06c74f3b57cdad76c7e466cfeedf0d3e5
description: Integrate Azure with Own application using the SCIM token and SCIM URL.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Set Up Azure SCIM Provisioning

Integrate Azure with Own application using the SCIM token and SCIM URL.

For detailed information, see the [App Service documentation](https://docs.microsoft.com/en-us/azure/active-directory/app-provisioning).

Azure SCIM provisioning is a two-part process consisting of first creating the SCIM App (API integration) followed by Configuring the App.

Own doesn't support Azure SCIM provisioning for Push Groups.

1. Create the SCIM App
    
    1. Select + New application | Create your own application and add app: SCIM 2.0 Test App (Header Auth).
    2. Go to the Provisioning tab and configure the API integration using the parameters generated from your Own app:
    
    - In the Tenant URL field, enter the SCIM URL.
    - In the Secret token field, enter the SCIM Token.
2. Configure the SCIM App
    
    1. Go to the Provisioning tab and configure the SCIM App.
    2. Enable the app for:
    
    - Create Users
    - Deactivate Users
3. Assignments: Select a person to assign to.
    
    Provisioning a new user will add the user across all Own regions. Removing a user from a region is supported from the UI in the Own platform.