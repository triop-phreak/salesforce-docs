---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6dfb7d788e2a864a9ead672027fcc4662777cf88f29d966a2e69bc01041f72c8
title: Add NASA as a Remote Site (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_add_nasa_as_a_remote_site.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_add_nasa_as_a_remote_site.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3670527c84301e10f7f237c0de18d9a4e16575b1afffe113c04028ca1ac988e6
description: For the managed package runtime, to be able to invoke NASA REST APIs from your org, you must add NASA as a Remote Site.
products:
  - Omnistudio
release: "264"
---
# Add NASA as a Remote Site (Managed Package)

For the managed package runtime, to be able to invoke NASA REST APIs from your org, you must add NASA as a Remote Site.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. From Setup, in the Quick Find box, type remote, then click **Remote Site Settings**.
2. Click **New Remote Site**.
3. For the **Remote Site Name**, enter NASA.
4. For the **Remote Site URL**, enter https://api.nasa.gov.
5. Click **Save**.

What’s next: [Get an API Key from NASA (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_get_an_api_key_from_nasa.htm&release=264.0.0&type=5 "For the managed package runtime, you must specify an API key every time you invoke a NASA REST API. You can get this key from NASA.").