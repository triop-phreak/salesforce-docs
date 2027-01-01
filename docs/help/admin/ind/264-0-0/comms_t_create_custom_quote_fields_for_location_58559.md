---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f6e4a440da2a9b6640da6ee3c22a0a032bd833a9fa6b1236b466067d825c4491
title: Create Custom Quote Fields for Location (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_create_custom_quote_fields_for_location_58559.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_create_custom_quote_fields_for_location_58559.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7ed3dc3cdba6109a19bfd8ccc14ac213ae18e34a1410d78511b89c543bb17aae
description: To create the link between the fields in the quote and the location, create custom quote fields for the location in the Quote Member object. In our example, we want to create custom quote fields for the city (San Francisco). Therefore, in this example, create custom quote fields for the city called LBPCity__c.
products:
  - Communications
release: "264"
---
# Create Custom Quote Fields for Location (Managed Package)

To create the link between the fields in the quote and the location, create custom quote fields for the location in the Quote Member object. In our example, we want to create custom quote fields for the city (San Francisco). Therefore, in this example, create custom quote fields for the city called _LBPCity\_\_c_.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

1. In your Enterprise Sales Management org, go to **Settings** and click **Setup**.
2. Click **Object Manager**.
3. In **Quick Find**, enter Quote and click **Quote Member**.
4. Click **Fields & Relationships** to view the available fields.
5. Create custom fields that you want to use for location-based pricing. For example, if you want to use the city of the subscriber to determine prices, create a field called _LBPCity\_\_c_.