---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e5ad229ba4e89cdcf80ef3adeca8f9bf730bf9cff83f2a44d20113f69111dc54
title: Fix Prior to Vlocity Insurance and Health Spring '20 (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_fix_prior_to_vlocity_insurance_and_health_spring20.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_fix_prior_to_vlocity_insurance_and_health_spring20.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 74b3a51298edacb7f1f868996ebd12adae06c1d3a5970ed197ceadf19faff4ec
description: For the managed package runtime, if you see the error, The LWC is inactive/invalid, after enabling LWC on a card layout, manually register your org domains on the Remote Site Settings Page in your org.
products:
  - Omnistudio
release: "264"
---
# Fix Prior to Vlocity Insurance and Health Spring '20 (Managed Package)

For the managed package runtime, if you see the error, The LWC is inactive/invalid, after enabling LWC on a card layout, manually register your org domains on the Remote Site Settings Page in your org.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/lwc_card_layout_error_due_to_remote_site_setting.png)

To register your org domains:

1. In your org, click the App Launcher, click Vlocity Cards, right-click anywhere in the tab, select **Frame Source** to open the iframe in a new browser tab, and copy your domain from the address bar. For example, copy https://MyDomainName--c.vf.force.com.
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/get_lwc_domain.png)
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/org_domain_for_vf_remote_site_url.png)
2. In your org, go to Setup > Security > Remote Site Settings.
3. Confirm that your org domains are not listed in the **Remote Site URL** column.
    
    ![View Remote Site URL column in Setup > Remote Site Settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/no_domain_in_remote_site_url_column.png)
4. Click **New Remote Site**.
5. Enter a **Remote Site Name** without spaces for the vf.force.com domain. For example, enter LWC\_VF.
6. Enter your copied visualforce.com URL in **Remote Site URL**. For example, enter https://MyDomainName--c.vf.force.com.
7. Confirm that the **Active** checkbox is enabled.
8. Click **Save**.
9. Repeat step 4.
10. Enter a **Remote Site Name** without spaces for the lightning.force.com domain. For example, enter LWC\_LF.
11. Enter the lightning.force.com URL visible in the address browser bar on all pages in your org. For example, enter https://MyDomainName.lightning.force.com.
12. Repeat steps 7 and 8.