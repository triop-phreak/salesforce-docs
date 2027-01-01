---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7291a4d33d3ab5179815294527cf67f7d99190265b42be0e403b20b01d941518
title: Remote Site URL Configuration (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_remote_site_config.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_remote_site_config.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: be24fdab09070c3f1510374f5132d5811c5b17cb47a6cf3ccd0f55494bba950c
description: For the managed package runtime, ensure that you configured the remote site URL correctly.
products:
  - Omnistudio
release: "264"
---
# Remote Site URL Configuration (Managed Package)

For the managed package runtime, ensure that you configured the remote site URL correctly.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

If you see the error, The LWC is inactive/invalid when trying to select a template in the Layout LWC field, check that there are Remote Site URLs set in the Remote Site Settings page in your org. You must grant access to your org's domain to enable LWC features. See [Fixing Inactive/Invalid Error When Enabling LWC on a Card Layout (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_fixing_inactive_invalid_error_when_enabling_lwc_on_a_card_layout.htm&release=264.0.0&type=5 "For the managed package runtime, grant access to your org domains to enable LWC features.").

![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/lwc_card_layout_error_due_to_remote_site_setting.png)