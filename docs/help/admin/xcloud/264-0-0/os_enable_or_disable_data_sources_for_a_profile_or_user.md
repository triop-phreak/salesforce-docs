---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dd0cf6f30386f50145b7356de0c26e3336817acd73c7f9fe87b04286ba90d57d
title: Enable or Disable Data Sources For a Profile or User (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_enable_or_disable_data_sources_for_a_profile_or_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_enable_or_disable_data_sources_for_a_profile_or_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 44a992efb1cfaee1e6d2e7f8f7c1a7f7c3b748d57814d16a151c968048a4afa7
description: For the managed package runtime, manually enable or disable a data source for a specific profile or user from Custom Settings in your org. For example, prevent system admins with limited permissions from using more complex data sources like an Apex REST or Apex Remote.
products:
  - Omnistudio
release: "264"
---
# Enable or Disable Data Sources For a Profile or User (Managed Package)

For the managed package runtime, manually enable or disable a data source for a specific profile or user from Custom Settings in your org. For example, prevent system admins with limited permissions from using more complex data sources like an Apex REST or Apex Remote.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. Click **Manage** next to Card Framework Configuration.
    
    ![Card Framework Default Org Datasource](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/cardframeworkdefaultorgdatasource.png)
2. Click **New** to create a new record for a specific user or profile.
    
    ![Card Framework Configuration settings to create New Profile or User](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/card_framework_configuration_new_profile_user_ds.png)
    
    Or click **Edit** to update data source access for an existing user or profile.
    
    ![Card Framework Configuration settings to edit Profile or User](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/card_framework_configuration_edit_profile_user_ds.png)
3. Select **Profile** or **User** from the **Location** list.
    
    ![Card Framework Configuration settings to select Profile or User](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/salesforce_cardframeworkconfiginfo_profileuser.jpg)
    
    - If you select **Profile**, you create a lookup to a specific defined profile.
    - If you select **User**, you create a lookup to a specific user.
4. Check or uncheck a checkbox for each Data Source you want to enable or disable for the selected profile or user, and click **Save**.