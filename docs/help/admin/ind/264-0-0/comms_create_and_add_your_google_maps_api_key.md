---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cb8f75be4d06aa38a94dd40d0f21d8941076c04e27ae5004a2b6622fd1d68964
title: Configure Your Google Maps API Key for Enterprise Sales Management (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_create_and_add_your_google_maps_api_key.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_create_and_add_your_google_maps_api_key.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 00914c5419bb551cd5a5a5afc0d7fa99ca6d1abf952c309c144bdb0a6cfa1512
description: Enterprise Sales Management uses Google Maps APIs to find locations on a map. To enable this functionality, you must generate the required Google Maps API key in Google Maps Platform. Then, add your Google Maps API key in your org. This API key is used to validate Google Maps API calls.
products:
  - Communications
release: "264"
---
# Configure Your Google Maps API Key for Enterprise Sales Management (Managed Package)

Enterprise Sales Management uses Google Maps APIs to find locations on a map. To enable this functionality, you must generate the required Google Maps API key in Google Maps Platform. Then, add your Google Maps API key in your org. This API key is used to validate Google Maps API calls.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

To create and add your Google Maps API key:

1. Follow the steps in the [Google Maps Platform Documentation](https://developers.google.com/maps/gmp-get-started) to get started with Google Maps and generate the required API key for the Google Maps JavaScript API and Geocoding API.
2. In your Enterprise Sales Management org, go to **Settings** and click **Setup**.
3. In **Quick Find**, enter Custom and click **Custom Metadata Types**.
4. Go to **VPLExpress** and click **Manage Records**.
5. On the VPLExpress custom metadata page, go to **GoogleMapAPI** and click **Edit**.
6. In **Value**, enter your Google Maps API key.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note If the Value field isn’t available, you can add it to the VPLExpress page layout.
    
    (**Custom Metadata Types** > **VPLExpress** > **VPLExpress Layout** > **Edit**)
7. Click **Save**.

- Your Google Maps API key is added in your org and is used whenever the Google Maps API is called.