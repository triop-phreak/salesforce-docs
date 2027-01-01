---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 08793b1178e1bd5e5687b42106ecee97b9bd320f68bc1b70941b70d2f0ca8ee5
title: Configure Visualforce Page Access (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_configure_visualforce_page_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_configure_visualforce_page_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7d7452a5798fb512a4a4a7d804a5b4ef5e3fa2a54666c6825e5f4d9fde9ed256
description: For the managed package runtime, configure Visualforce page access to ensure that users see Vlocity Card Layouts on Experience pages.
products:
  - Omnistudio
release: "264"
---
# Configure Visualforce Page Access (Managed Package)

For the managed package runtime, configure Visualforce page access to ensure that users see Vlocity Card Layouts on Experience pages.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. From Setup, type Users in the Quick Find box and click **Profiles**.
2. Find the profile for the users who will be accessing the community and click the profile name.
    
    If you click **Edit**, you won't see the Enabled Visualforce Page Access settings.
3. Scroll to the Enabled Visualforce Page Access section and click **Edit**.
4. Make sure the following pages are in the Enabled Visualforce Pages list:
    
    - namespace.CommunityCanvas
    - namespace.ConsoleCards
    - namespace.UniversalCardPage
5. Click **Save**.