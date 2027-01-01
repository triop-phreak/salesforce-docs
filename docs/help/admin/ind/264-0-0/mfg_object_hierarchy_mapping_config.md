---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b5efe9661d5f00c6dca587ada3d7242cd40c4f26f47632bd44c2f464d5bf4a00
title: Set Up and Configure Object Hierarchy Mapping
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_object_hierarchy_mapping_config.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_object_hierarchy_mapping_config.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 510d35e1b4ec8c62f86bda155765a1206d6f429e932de1a150545587c4a22198
description: To use Object Hierarchy Mapping, create a connected app enabled for OAuth. With this connected app, you can create, save, and deploy your mappings. Basically, you’re creating an app to use an app. Don’t worry, we walk you through the steps.
products:
  - Manufacturing
release: "264"
---
# Set Up and Configure Object Hierarchy Mapping

To use Object Hierarchy Mapping, create a connected app enabled for OAuth. With this connected app, you can create, save, and deploy your mappings. Basically, you’re creating an app to use an app. Don’t worry, we walk you through the steps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_important.png)

Important Connected apps creation is restricted as of Spring ‘26. You can continue to use existing connected apps during and after Spring ‘26. However, we recommend using [external client apps](https://help.salesforce.com/s/articleView?id=xcloud.external_client_apps.htm&language=en_US) instead. If you must continue creating connected apps, contact Salesforce Support.

See [New connected apps can no longer be created in Spring ‘26](https://help.salesforce.com/s/articleView?id=005228017&type=1&language=en_US) for more details.

1. **[Create a Connected App for Object Hierarchy Mapping](https://help.salesforce.com/s/articleView?id=ind.mfg_object_hierarchy_mapping_create_connected_app.htm&release=264.0.0&type=5)**  
    Create a connected app after you install the Object Hierarchy Mapping package.
2. **[Configure the Authentication Provider for Object Hierarchy Mapping](https://help.salesforce.com/s/articleView?id=ind.mfg_object_hierarchy_mapping_post_installation_update_auth_provider.htm&release=264.0.0&type=5)**  
    Configure the authentication provider for the connected app used with Object Hierarchy Mapping.
3. **[Update the Connected App Configuration for Object Mapping Hierarchy](https://help.salesforce.com/s/articleView?id=ind.mfg_object_hierarchy_mapping_update_callback_url.htm&release=264.0.0&type=5)**  
    Update the connected app configuration with the Callback URL from the authentication provider.
4. **[Configure the Named Credentials for Object Hierarchy Mapping](https://help.salesforce.com/s/articleView?id=ind.mfg_object_hierarchy_mapping_update_named_principal.htm&release=264.0.0&type=5)**  
    Named credential are used to specify the URL of a callout endpoint and its required authentication parameters in one definition. Update the named credentials for the connected app for Object Hierarchy Mapping.