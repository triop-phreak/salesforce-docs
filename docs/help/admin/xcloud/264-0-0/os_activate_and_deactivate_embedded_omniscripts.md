---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1fb1b93c745219b72727e8e4dbd178fe703dbc27383d0baae455564e8c2cf3ad
title: Activate and Deactivate Embedded Omniscripts (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_activate_and_deactivate_embedded_omniscripts.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_activate_and_deactivate_embedded_omniscripts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aa65370d497e9676158ea685db6266474f9a0bc478b35d4ca0c7f08f2a224ceb
description: For the managed package runtime, when you activate or deactivate an embedded script, Vlocity updates all activated parent scripts to reflect the change.
products:
  - Omnistudio
release: "264"
---
# Activate and Deactivate Embedded Omniscripts (Managed Package)

For the managed package runtime, when you activate or deactivate an embedded script, Vlocity updates all activated parent scripts to reflect the change.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Learn how to embed an Omniscript in other Omniscripts. See [Embed an Omniscript in Another Omniscript (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_embed_an_omniscript_in_another_omniscript.htm&release=264.0.0&type=5 "For the managed package runtime, an Omniscript can be reused in one or more existing Omniscripts. Reusing Omniscripts enables you to build a variety of smaller scripts and then piece them together into one or more parent scripts. Embedded Omniscripts behave just like other Omniscript elements.").

1. From the Setup section of the embedded script, click **Activate Version** or **Deactivate Version**.
2. Verify the Affected Omniscripts (any Active Omniscript that this form is embedded in), and click **Proceed**.
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/salesforce_omniscript_addrscripts.png)
3. After the parent scripts update, click **Done**.