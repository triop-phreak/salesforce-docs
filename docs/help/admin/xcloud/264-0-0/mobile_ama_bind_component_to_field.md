---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1d2d304863487dd1a0d2c2566206044ccab6b01722b935b98d7edc03aea571c7
title: Bind a Component to a Field
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/mobile_ama_bind_component_to_field.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.mobile_ama_bind_component_to_field.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bb57c580d829cff8a4b999c04c282a6c54151dac1b3c64cdc62d243b6b80ed4d
description: Connect a single component, such as a text component, to a field from a data source so that it shows one field value.
release: "264"
---
# Bind a Component to a Field

Connect a single component, such as a text component, to a field from a data source so that it shows one field value.

Add a data source to the screen before you bind components on it.

1. Select a component that can show data.
2. In the properties panel, select the data binding icon for the property to populate.
3. Select the data source, such as Active opportunities.
    
    If no data source appears, add one to the screen first.
4. In the expression builder, drill into the record's fields and select the field to show, such as Description.
5. Save your change.
    
    In edit mode and in an authenticated preview session, the component shows live data from your org.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-mobile_ama-264-0-0-production-enus/6eacca93-0343-4562-bea0-8764f7f0ffdf/images/icon_example.png)

Example

When a single component is bound to a source that returns more than one record, the component shows the field from the first record in the source. To repeat content across every record, bind a dynamic component instead.