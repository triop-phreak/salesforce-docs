---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 90b9ad49aee0092c1219bbcb05bc80a3a963140a28bb687cedf9d651374a92ac
title: Set Up Okta SCIM Provisioning
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/platform_o_scim_okta_provisioning.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.platform_o_scim_okta_provisioning.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e1b4d054fabeec4a33bb20bc96d48665c7f0ef55816ea7aa8d6f51da49a02251
description: Integrate Okta with Own application using the SCIM token and SCIM URL.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Set Up Okta SCIM Provisioning

Integrate Okta with Own application using the SCIM token and SCIM URL.

For detailed information, see the [OKTA documentation for App integrations](https://help.okta.com/oie/en-us/content/topics/apps/apps_apps.htm).

Okta SCIM provisioning is a two-part process consisting of first creating the SCIM app (API integration) followed by configuring the app.

Own supports Okta SCIM provisioning for individuals or for groups.

To provision a new user to specific Own regions, create a new group configured with an attribute corresponding to Own regions and add the user to the group.

Own doesn't support Okta SCIM provisioning for Push Groups.

1. Create the SCIM App
    
    1. Click Browse App Catalog and add app: SCIM 2.0 Test App (Header Auth).
    2. Go to the Provisioning tab and configure the API integration using the parameters generated from your Own app:
    
    - In the Base URL field, enter the SCIM URL.
    - In the API Token field, enter the SCIM Token.
2. Configure the SCIM App
    1. Go to the Provisioning tab and Configure the SCIM App.
    2. Enable the app for:
        
        - Create Users
        - Deactivate Users
        
        Update User Attributes is unsupported.
3. Assignments: Own supports both assignment to people and assignment to groups.
    
    Adjustments, for example changing the role, are made through the Own Application UI.
    
    1. Assign to People: Select a person to assign to.
        
        This creates a user in all regions with the role of Read-only in the Default Business Unit.
        
        For multi-region accounts, to assign to a specific region, add a new regions attribute. See Add Attribute.
    2. Assign to Groups with Regions Attribute. Users created via SCIM integration are assigned the role of Read-only in the Default Business Unit.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)
    
    Note
    
    The business unit requires the name **Default Business Unit**.
    
    Deleting or changing the business unit name causes the integration to fail.
4. Add Attribute:
    1. Go to SCIM Application, Provisioning.
    2. Under Attribute Mappings click Go to Profile Editor and add the attribute:
        
        - Display name: regions
        - Variable name: regions
        - External name: regions
        - External namespace: urn:ietf:params:scim:schemas:core:2.0
5. Configure Regions: When assigning the SCIM App, under the regions attribute, enter a comma-separated list of the required Own regions. For example: us1,emea2

To update an existing user's access from an existing region to a new region remove the user from the existing regions attribute in the IdP then assign the user to the new regions attribute in the IdP.