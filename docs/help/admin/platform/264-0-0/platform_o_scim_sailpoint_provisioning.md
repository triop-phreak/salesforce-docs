---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5c2b1788ede8dee5c2efc27ec152aa894c2c56e1a64a571678e899ae2f3466e5
title: Set Up SailPoint SCIM Provisioning
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/platform_o_scim_sailpoint_provisioning.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.platform_o_scim_sailpoint_provisioning.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e9cd5b45aa899991cab88fdb90b80a004c58550edf6e1c1b2c4d7bb8b731fbf
description: Integrate SailPoint with the Own Data Platform application using the SCIM token and SCIM URL.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Set Up SailPoint SCIM Provisioning

Integrate SailPoint with the Own Data Platform application using the SCIM token and SCIM URL.

For detailed information, see the [Connecting SailPoint and SCIM 2.0 System](https://documentation.sailpoint.com/connectors/scim_2_0/help/integrating_scim2/connecting_to_scim2.0.html).

SailPoint SCIM provisioning is a two-part process consisting of first creating the SCIM App (API integration) followed by configuring the app.

Own doesn't support SailPoint SCIM provisioning for Push Groups.

1. Create the SCIM App:
    1. Go to Applications, Application Definition and select Add New Application.
        
        - Name: SCIM 2.0 Test App (Header Auth).
        - Application Type: SCIM 2.0.
    2. Go to Applications, Application Definition and select SCIM 2.0 Test App (Header Auth).
    3. Go to the Configuration, Settings tab and configure the API integration using the parameters generated from your app:
        
        - Enter the SCIM URL in the Base URL field.
        - Enter the SCIM Token in the API Token field.
2. Configure the SCIM App:
    1. Go to the Configuration, Settings tab and configure the SCIM App.
    2. Enable the app for:
        
        - Create Users
        - Deactivate Users
3. Assignments:
    
    1. Select a person to assign to.
    
    Provisioning a new user will add the user across all Own regions. Removing a user from a region is supported from the UI in the Own platform.