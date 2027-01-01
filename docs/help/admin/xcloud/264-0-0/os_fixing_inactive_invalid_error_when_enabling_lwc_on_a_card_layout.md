---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 83eef6b91de74f5710c90d57fb189cdc1ae58ae5a1a50a71db284543ba092050
title: Fixing Inactive/Invalid Error When Enabling LWC on a Card Layout (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_fixing_inactive_invalid_error_when_enabling_lwc_on_a_card_layout.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_fixing_inactive_invalid_error_when_enabling_lwc_on_a_card_layout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ba558256361a877c29bf6631a734da62e27ff31825c00b28bd81616a1fe8dbd0
description: For the managed package runtime, grant access to your org domains to enable LWC features.
products:
  - Omnistudio
release: "264"
---
# Fixing Inactive/Invalid Error When Enabling LWC on a Card Layout (Managed Package)

For the managed package runtime, grant access to your org domains to enable LWC features.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

When spinning a new org or new installation, the Tooling API calls necessary for Vlocity LWC may fail if the Remote Site Settings page in your org does not include the URLs required.

The required URLs are your org's lightning.force.com URL and the vf.force.com URL of the Visualforce page that contains the Card Designer.

- **[Fix Beginning with Vlocity Insurance and Health Spring '20 (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_fix_beginning_with_vlocity_insurance_and_health_spring20.htm&release=264.0.0&type=5)**  
    For the managed package runtime, if you receive a warning on your Vlocity Cards home page, and the error message, The LWC is inactive/invalid, on a card layout after enabling LWC, the required Remote Site URLs are missing. You can automatically register your org domains in one click from the Vlocity Cards home page.
- **[Fix Prior to Vlocity Insurance and Health Spring '20 (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_fix_prior_to_vlocity_insurance_and_health_spring20.htm&release=264.0.0&type=5)**  
    For the managed package runtime, if you see the error, The LWC is inactive/invalid, after enabling LWC on a card layout, manually register your org domains on the Remote Site Settings Page in your org.