---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4c568a53c9a2c31b079d16a791c6e7d04e4c76fcfdf1a4b35368efae8a837d0f
title: Reference a Static Resource in a Tracking Configuration (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_reference_a_static_resource_in_a_tracking_configuration.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_reference_a_static_resource_in_a_tracking_configuration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c3683fa86c6dd675c2aeab7cefacbfdfa3dc7cfd2d6bb41013489a02481aa52
description: For the managed package runtime, after you create the static resource for a third-party analytics vendor, the next step is to reference it in a Web Tracking Configuration.
products:
  - Omnistudio
release: "264"
---
# Reference a Static Resource in a Tracking Configuration (Managed Package)

For the managed package runtime, after you create the static resource for a third-party analytics vendor, the next step is to reference it in a Web Tracking Configuration.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. Go to the Vlocity Web Tracking Configuration record page and click **Edit**.
2. Change the **Type** to **Static Resource**.
3. In the **Static Resource Page** field, type resourcename/filename.html.
    
    For example, if the static resource name is myresource and the file name is mytrackingmanager.html, type myresource/mytrackingmanager.html.
4. Click **Save**.
5. Close and reopen the browser to refresh the session storage. (Refreshing the browser is not sufficient.)