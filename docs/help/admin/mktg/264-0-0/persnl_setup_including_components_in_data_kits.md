---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2f8ed2627635d3b33c76f2f98fbaa78a7d7894da06f05c765afc52126f837961
title: Including Personalization Components in Data Kits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_setup_including_components_in_data_kits.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_including_components_in_data_kits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0243afb58e8584bdaf3d6d1d83e0e415936087d6de8ccc9c84b7966fe68afbe4
description: To streamline installations and deploy more complete solutions for Salesforce Personalization, add packageable personalization components to a Data 360 data kit. You can publish the data kit using Package Manager, and then deploy your customized solution in Data 360.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Including Personalization Components in Data Kits

To streamline installations and deploy more complete solutions for Salesforce Personalization, add packageable personalization components to a Data 360 data kit. You can publish the data kit using Package Manager, and then deploy your customized solution in Data 360.

Packageable Personalization components include:

- Personalization Points
- Content Schemas
- Personalization Recommenders
- Engagement Signals
- Personalization Objectives
- Calculated Affinity
- Experience Templates

When you add personalization components to a package, keep these considerations in mind:

- All required objects that are related with configuring the component are automatically added. For example, when you add an objective-based recommender to a package, the underlying objective, engagement signals, mapped DMOs, and data graph relationships are also added.
- Even though data graph relationships are included when you add a personalization component, specific related and mapped objects aren’t included with the data graph. Always add any mapped objects to the data kit you’re creating, or confirm that the objects already exist in the org where you plan to install the data kit.
- Packages don’t currently support adding filters.

For more details, see [Data Kits](https://help.salesforce.com/s/articleView?id=data.c360_a_data_package_kits.htm&language=en_US) in Data 360 Help.

#### See Also

- [_Salesforce Help:_ Create a Data Kit](https://help.salesforce.com/s/articleView?id=data.c360_a_data_stream_bundle_package_kits.htm&language=en_US)
- [_Salesforce Help:_ Publish a Data Kit](https://help.salesforce.com/s/articleView?id=data.c360_a_publish_package_kit.htm&language=en_US)
- [_Salesforce Help:_ Deploy Data Kit Components in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_deploy_data_kit_components.htm&language=en_US)