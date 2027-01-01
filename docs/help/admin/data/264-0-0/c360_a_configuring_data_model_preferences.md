---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1e98e23e47be98f7ab1754fed8ac9919b499d04ebac569c0b7d791bc8fc62e56
title: Configuring Data Model Preferences
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_configuring_data_model_preferences.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_configuring_data_model_preferences.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 333c393a5313f617a9cfc47bba94d65a3a0ef0104ca12e07335699977a7ba6e9
description: Learn more about how to configure data model preferences in Data 360.
products:
  - Data 360
release: "264"
---
# Configuring Data Model Preferences

Learn more about how to configure data model preferences in Data 360.

When ingesting a data stream that includes consumer consent preferences fields, map the fields custom objects or attributes within the Data 360 data model.

If you’re storing consent on standard or custom data model object (DMO), define the appropriate relationships between those objects and the Individual DMO.

If you’re storing consent on multiple DMOs (standard or custom), define the appropriate relationships between those objects.x

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_tip.png)

Tip We recommend that consent preferences be mapped to objects from the [Privacy Data Model](https://help.salesforce.com/s/articleView?id=data.c360_a_privacy_data_model.htm&type=5&language=en_US) but they can be mapped to custom objects as well.

#### See Also

- [_Salesforce Help_: Data Model Objects](https://help.salesforce.com/s/articleView?id=data.c360_a_data_model_objects.htm&release=264.0.0&type=5 "Create, view, and manage data model objects (DMOs). DMOs are fundamental to Data 360. Familiarize yourself with the definitions, concepts, and resources related to DMOs before creating or working with them.")
- [_Salesforce Help_: Customer 360 Data Model: Individual and Contact Points](https://help.salesforce.com/s/articleView?id=data.c360_a_cloud_information_model_individual_and_contact_points.htm&release=264.0.0&type=5 "When using the Customer 360 Data Model, Data 360 prepares a list of Salesforce-published objects, fields, metadata, and relationships to ensure consistency across applications and business processes. Individual and contact point objects are important concepts for successful and complete data streams.")