---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 49e06e0bb5998bbf7f1a255ab2d5bc12ddf4fc651a6867a278c18cc876373116
title: Underlying Entities in Marketplace Apps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_mark_underlying.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_mark_underlying.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 42be093d76b2a0778a49b0f09a2db9bc2643b9aebeb062b12f2170e598984664
description: Underlying entities are created behind the scenes after Marketplace apps install. They enable the app to function properly. Each app has its own set or combination of underlying entities depending on the app’s purpose and functionality.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Underlying Entities in Marketplace Apps

Underlying entities are created behind the scenes after Marketplace apps install. They enable the app to function properly. Each app has its own set or combination of underlying entities depending on the app’s purpose and functionality.

You can edit these entities outside of the app to change the app’s behavior. These are the types of underlying entities available:

- Data streams
- Filtered measurements
- Calculated measurements
- Calculated dimensions
- Insights bots
- Goals
- Data source authentications

It’s important to mention that underlying entities can’t be deleted as they’re vital for the app’s behavior. If for some reason you must delete an underlying entity then you must uninstall the app.

- **[Identifying Underlying Entities](https://help.salesforce.com/s/articleView?id=mktg.dato_mark_underlying_identify.htm&release=264.0.0&type=5)**  
    You can differentiate between different types of entities, by looking at the naming convention of the entity.
- **[Editing Underlying Entities](https://help.salesforce.com/s/articleView?id=mktg.dato_mark_underlying_edit.htm&release=264.0.0&type=5)**  
    Underlying Entities are editable so that you can apply your own business logic to the app’s entities.