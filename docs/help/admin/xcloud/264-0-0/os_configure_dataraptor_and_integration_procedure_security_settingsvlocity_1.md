---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2f7bef65019c6f1da018b8ef34e9d4f3c3416fc1f448c7270ea13bb257a912ce
title: Configure Omnistudio Data Mapper and Integration Procedure Security Settings (Omnistudio for Managed Packages) (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_configure_dataraptor_and_integration_procedure_security_settingsvlocity_1.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_configure_dataraptor_and_integration_procedure_security_settingsvlocity_1.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e280980bb63d0c5657cacf7b18c99e24b5c01bd07cf17f5297644d514e4dc289
description: For the managed package runtime, you can change settings for Data Mapper and Integration Procedure security in Setup.
products:
  - Omnistudio
release: "264"
---
# Configure Omnistudio Data Mapper and Integration Procedure Security Settings (Omnistudio for Managed Packages) (Managed Package)

For the managed package runtime, you can change settings for Data Mapper and Integration Procedure security in Setup.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

The settings you configure in this task are listed in [Data Mapper and Integration Procedure Security Settings](https://help.salesforce.com/s/articleView?id=xcloud.os_dataraptor_and_integration_procedure_security_settings_1.htm&release=264.0.0&type=5 "For the managed package runtime, these settings affect Data Mapper and Integration Procedure security.").

These steps apply if you use Omnistudio for Managed Packages.

1. Go to Setup.
    
    - In Lightning Experience, click the gear icon and select **Setup** from the menu.
    - In Salesforce Classic, click the user menu and select **Setup** from the menu.
2. In the Quick Find field, enter Custom Settings.
3. Click **Custom Settings**.
4. Click the letter **G** in the index across the top.
    
    ![The Custom Settings page lists settings with names that begin with G.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/customsettingsg.png)
5. To the left of **General Settings**, click **Manage**.
    
    ![The Custom Settings page lists General Settings.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/generalsettings.png)
6. Click **New**.
7. Enter a **Name** and a **Value**.
    
    For a list of settings, see [Data Mapper and Integration Procedure Security Settings](https://help.salesforce.com/s/articleView?id=xcloud.os_dataraptor_and_integration_procedure_security_settings_1.htm&release=264.0.0&type=5 "For the managed package runtime, these settings affect Data Mapper and Integration Procedure security.").
8. Click **Save**.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_important.png)

Important During the week of February 2, 2026, Salesforce enables the AdvancedOmnistudioAccessCheck, ApexClassCheckForIP, ApexClassCheck, EnforceDMFLSAndDataEncryption, and EnableQueryWithFLS settings by default to enhance org security. Review and prepare your configuration for a seamless transition and to prevent potential service interruptions. See [Previously Enforced Security Checks for Omnistudio for Managed Packages](https://help.salesforce.com/s/articleView?id=xcloud.os_advanced_security_updates_overview.htm&release=264.0.0&type=5 "Advanced security checks for Omnistudio for Managed Packages enhance data protection by enforcing stricter validation of access and permissions. When enabled, these checks validate object-level access, field-level security, and Apex class permissions for all users, including guest, authenticated, and non-authenticated users, across Omnistudio components.").