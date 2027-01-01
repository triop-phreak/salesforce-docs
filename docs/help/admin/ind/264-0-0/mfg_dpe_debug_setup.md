---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6a620a00a0600a5aa1088ee3f91c1d0212af328ed6ede31e6818c0de0b294b41
title: Set Up and Configure the Data Processing Engine Debug App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_dpe_debug_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_dpe_debug_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a39c7158d1731878a8369a4d997dc5a25e8c5bf7f36fb829410efbbe4402f81b
description: To get started with the Data Processing Engine Debug app, install the unmanaged package in your org, and then create custom labels and a connected app. Finally, configure the authentication provider and the named credential associated with the connected app.
products:
  - Manufacturing
release: "264"
---
# Set Up and Configure the Data Processing Engine Debug App

To get started with the Data Processing Engine Debug app, install the unmanaged package in your org, and then create custom labels and a connected app. Finally, configure the authentication provider and the named credential associated with the connected app.

- **[Install the Data Processing Engine Debug Package](https://help.salesforce.com/s/articleView?id=ind.mfg_dpe_debug_install_package.htm&release=264.0.0&type=5)**  
    To configure and use the Data Processing Engine Debug app, first install the Data Processing Engine Debug unmanaged package in Salesforce.
- **[Create Custom Labels for the Data Processing Engine Debug App](https://help.salesforce.com/s/articleView?id=ind.mfg_dpe_debug_custom_labels.htm&release=264.0.0&type=5)**  
    Create custom labels for the objects and fields in the Data Processing Engine Debug app. Custom labels are custom text values that enable developers to create multilingual applications.
- **[Create the ToolingAppDPE Connected App](https://help.salesforce.com/s/articleView?id=ind.mfg_dpe_debug_create_connected_app.htm&release=264.0.0&type=5)**  
    Create a connected app after you install the Data Processing Engine Debug package. A connected app is a framework that enables an external application to integrate with Salesforce by using APIs and standard protocols.
- **[Update the Authentication Provider for the Data Processing Engine Debug App](https://help.salesforce.com/s/articleView?id=ind.mfg_dpe_debug_auth_provider.htm&release=264.0.0&type=5)**  
    Update the authentication provider for the Data Processing Engine Debug app with the consumer details of the ToolingAppDPE connected app.
- **[Update the ToolingAppDPE Connected App Configuration](https://help.salesforce.com/s/articleView?id=ind.mfg_dpe_debug_update_connected_app.htm&release=264.0.0&type=5)**  
    Update the ToolingAppDPE connected app configuration with the callback URL from the associated authentication provider.
- **[Configure the Named Credentials for Data Processing Engine Debug](https://help.salesforce.com/s/articleView?id=ind.mfg_dpe_debug_named_credentials.htm&release=264.0.0&type=5)**  
    Named credentials specify the URL of a callout endpoint and its required authentication parameters in one definition. Update the named credentials for the connected app for the Data Processing Engine Debug app.