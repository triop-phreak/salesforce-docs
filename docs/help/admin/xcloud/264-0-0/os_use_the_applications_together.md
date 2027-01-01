---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fd3f0ec0160c8cadfe924af43b33ddc2f4991268623bd489c4038c871f89c72f
title: Use the Applications Together (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_use_the_applications_together.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_use_the_applications_together.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 03fb8d30f49039cc88c6cf525f98f019a774f60abb3acbe575bda99e8678c9de
description: For the managed package runtime, use the Omnistudio applications together. Create guided interactions with Omniscripts; get and post data with Omnistudio Data Mappers and Integration Procedures; and display data and launch actions with Classic Cards or Flexcards.
products:
  - Omnistudio
release: "264"
---
# Use the Applications Together (Managed Package)

For the managed package runtime, use the Omnistudio applications together. Create guided interactions with Omniscripts; get and post data with Omnistudio Data Mappers and Integration Procedures; and display data and launch actions with Classic Cards or Flexcards.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Here's an example of Classic Cards or Flexcards, Omniscripts, and Data Mappers used together to:

- Display and provide a context for information and actions
- Complete a guided process
- Retrieve the correct data for the process

The agent views order-related information and actions contained in the card. When the agent clicks the new order link on the card, an Omniscript launches to begin a guided process for purchasing products. Omniscript uses a Data Mapper to get a list of products for display. Then the agent can choose one or more products for purchase. When the purchasing process ends, the Omniscript returns the agent to the view that includes the Orders card.

![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/useappstogether.png)