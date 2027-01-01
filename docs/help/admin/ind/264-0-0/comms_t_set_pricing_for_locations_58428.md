---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8134c7b668019abbdd5f19f6ac1dba6c979e36e22ffbc8e151af1371f7bcd649
title: Set Up Rules or Pricing for Locations in Enterprise Sales Management (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_set_pricing_for_locations_58428.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_set_pricing_for_locations_58428.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4515cdc6b8da3b6e1485dd86ba31cd8544950a1058512851eb0c1f8e5368c028
description: Enterprise Sales Management allows you to configure the pricing based on the location of a site. This feature allows you accurately price locations based on country, state, or any other location-specific field.
products:
  - Communications
release: "264"
---
# Set Up Rules or Pricing for Locations in Enterprise Sales Management (Managed Package)

Enterprise Sales Management allows you to configure the pricing based on the location of a site. This feature allows you accurately price locations based on country, state, or any other location-specific field.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)

Note

While the enterprise cart displays location-based pricing, the working cart doesn't factor in location-based pricing when displaying prices.

## Set Pricing for Locations Using Child Price Lists

1. Configure your org for context rules.
2. Create custom enterprise quote fields for locations.
3. Customize the Integration Procedures.
4. Create child price lists and rules for locations.

![example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)

example

Configure Broadband Pricing for San Francisco

With location-based pricing, you can provide subscribers in different locations unique prices. For example, say that you have locations in California and Florida. In San Francisco, California, a new competitor called Acme is offering discounted prices on broadband plans that undercut your prices. This move is costing you business and you want to match their prices. To better compete with Acme, you can customize the pricing for San Francisco to match the prices of the competitor. You can set lower prices for San Francisco, while still maintaining your existing prices in Florida. Now, when you add broadband plans for any sites in San Francisco, Enterprise Sales Management calculates and displays unique prices for the state in the Summary.

## Related Information

[Price Lists in EPC](https://help.salesforce.com/s/articleView?id=ind.comms_price_lists_in_epc.htm&language=en_US&type=5)

- **[Configure Your Org to Use Context Rules in Enterprise Sales Management (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_t_configure_your_org_to_use_context_rules_58449.htm&release=264.0.0&type=5)**  
    Before you can use location-based pricing, you must configure your org to use context rules.
- **[Create Custom Quote Fields for Location (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_t_create_custom_quote_fields_for_location_58559.htm&release=264.0.0&type=5)**  
    To create the link between the fields in the quote and the location, create custom quote fields for the location in the Quote Member object. In our example, we want to create custom quote fields for the city (San Francisco). Therefore, in this example, create custom quote fields for the city called _LBPCity\_\_c_.
- **[Modify Integration Procedures for Location-Based Pricing (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_t_modify_integration_procedures_for_location_based_pricing_58583.htm&release=264.0.0&type=5)**  
    To use location-based pricing, you must modify the `AddQMQGToWC` OmniStudio integration procedures.