---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 417cacd3470c9e5403e8bfc2a7b07928eeb7ac1abd59953b51068dc1fc0515ac
title: Enable or Disable Data Sources for an Org (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_enable_or_disable_data_sources_for_an_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_enable_or_disable_data_sources_for_an_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c3c575b3ff63bf486ca19aa1c966fc36124ff8f7e6f0742b3809d01fadb4f16c
description: For the managed package runtime, manually enable or disable a data source from Custom Settings in your org. By default, all data source types are enabled for an organization.
products:
  - Omnistudio
release: "264"
---
# Enable or Disable Data Sources for an Org (Managed Package)

For the managed package runtime, manually enable or disable a data source from Custom Settings in your org. By default, all data source types are enabled for an organization.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. Go to **Setup** and select **Custom Settings**.
2. Click **Manage** next to Card Framework Configuration.
    
    ![Card Framework Default Org Datasource](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/cardframeworkdefaultorgdatasource.png)
3. Verify if the **Default Organization Level Value** record exists:
    
    - If so, click **Edit**.
        
        ![Card Framework Config Setup Owner](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/cardframeworkconfigsetupowner.png)
    - If the default organization level does not exist, click **New** to create a new record.
        
        ![Card Framework Configuration New Default](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/card_framework_configuration_new_default.png)
4. Check or uncheck the checkbox for each data source that you want to enable or disable for your org and click **Save**.