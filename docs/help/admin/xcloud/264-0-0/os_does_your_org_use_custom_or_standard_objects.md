---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f42676ae6a0bda1e37908d0fec4f5d51e7fe7112c86bbdc8129c51c76dd18fe4
title: Does Your Org Use Custom or Standard Objects? (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_does_your_org_use_custom_or_standard_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_does_your_org_use_custom_or_standard_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 211759364a9bc7312e83dbf00c73c9bcd8b726e1ead88c1141069c01bbd5d7f5
description: For the managed package runtime, to determine whether your org uses Omnistudio standard objects or Omnistudio for Managed Packages custom objects, go to Setup and find Omni Interaction Configuration.
products:
  - Omnistudio
release: "264"
---
# Does Your Org Use Custom or Standard Objects? (Managed Package)

For the managed package runtime, to determine whether your org uses Omnistudio standard objects or Omnistudio for Managed Packages custom objects, go to Setup and find **Omni Interaction Configuration**.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

- If an entry named **TheFirstInstalledOmniPackage** is present, your org uses Omnistudio standard objects.
- If you can't find **Omni Interaction Configuration** or the **TheFirstInstalledOmniPackage** entry is not present, your org uses Omnistudio for Managed Packages custom objects.