---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6e5ba874e6c63b0d11f3e9119303bd9efb72d2a84dd3934537869a34c6a9b402
title: Configure Images for Guest Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/salesforce_app_agentforce_builder_configure_images.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_agentforce_builder_configure_images.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 084e93bc8ef8cc56ce4fa6919e9fac2807baaf73c063461877f40aedcbfef961
description: Make sure images display correctly for unauthenticated (guest) users on mobile.
products:
  - Mobile App Mobile App Mobile App
  - Cross Cloud Cross Cloud Cross Cloud
release: "264"
---
# Configure Images for Guest Users

Make sure images display correctly for unauthenticated (guest) users on mobile.

Depending on where the image is saved, the setup is different.

 
| Image Source | Setup Required |
| --- | --- |
| Static image (Image component) from an external URL | Add the URL's domain to Trusted URLs in Setup to allow the mobile client to render the image for unauthenticated users. |
| Static image (Image component) from CMS | Deploy the asset in a public CMS channel so the mobile client can access it for unauthenticated users. |
| Data image (Data Image component) sourced from your Apex action | Make sure the URLs returned by the Apex class point to publicly accessible endpoints. The responsibility is with the Apex developer, not the builder admin. |