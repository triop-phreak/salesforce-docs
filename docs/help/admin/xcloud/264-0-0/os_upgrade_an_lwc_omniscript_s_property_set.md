---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 590afaa9e02c65056cb855ebaf313ecd26157a359d2276225bf06f98bb2c7c5c
title: Upgrade an LWC Omniscript's Property Set (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_upgrade_an_lwc_omniscript_s_property_set.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_upgrade_an_lwc_omniscript_s_property_set.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 169b43a645debb23d6a0bdb95b3ccbddc2f3642878dba2a3b35a0f41a26b31af
description: For the managed package runtime, when using an existing Omniscript in the LWC Omniscript Designer, create a new version of the Omniscript to update the Omniscript's property set.
products:
  - Omnistudio
release: "264"
---
# Upgrade an LWC Omniscript's Property Set (Managed Package)

For the managed package runtime, when using an existing Omniscript in the LWC Omniscript Designer, create a new version of the Omniscript to update the Omniscript's property set.

Without a new version, errors could appear in the designer. Prevent or resolve this error by upgrading the Omniscript's property set.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/owc_missing_property_error.png)

1. From your Omniscript, click **New Version** to trigger a class that adds any missing JSON properties.
2. Repeat the process for any older or imported Omniscripts.