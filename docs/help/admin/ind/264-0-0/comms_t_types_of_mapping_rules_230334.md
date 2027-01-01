---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c80733b17d726ea77dc46b511f54b51bdb839d2fd704b8c1dfef522027b4f71a
title: Types of Mapping Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_types_of_mapping_rules_230334.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_types_of_mapping_rules_230334.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 43ca8ee090cb561f6ce4526089aee1d9bcc4b423d496f6ec77d24a9def3740c2
description: When configuring mapping rules for a decomposition relationship, you must select a mapping type that defines how data from a source product attribute or field maps to a corresponding destination product attribute.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Types of Mapping Rules

When configuring mapping rules for a decomposition relationship, you must select a mapping type that defines how data from a source product attribute or field maps to a corresponding destination product attribute.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

Note

Mapping rules only apply if a decomposition relationship is activated, for example, if a condition set for the decomposition relationship is evaluated as `true`.

Order Management supports the following mapping types:

- [Ad-Verbatim](https://help.salesforce.com/s/articleView?id=ind.comms_t_types_of_mapping_rules_230334.htm&release=264.0.0&type=5)
- [List Mapping](https://help.salesforce.com/s/articleView?id=ind.comms_t_types_of_mapping_rules_230334.htm&release=264.0.0&type=5)
- [Static Mapping](https://help.salesforce.com/s/articleView?id=ind.comms_t_types_of_mapping_rules_230334.htm&release=264.0.0&type=5)

## Ad-Verbatim Mapping Type

In an Ad-Verbatim mapping, the value of the source attribute is copied as is to the destination attribute on the decomposed product. In other words, no transformation of the value is performed.

## List Mapping Type

List mapping is configured as pairs of source value and destination value. For a given list mapping, the source value is set to the corresponding destination value.

For example, a source commercial product has the attribute Speed with two values: Fast and Ultra Fast. The destination technical product has a Bandwidth attribute with two values: 2 Mbps and 10 Mbps. You create the following List mapping for the Speed and Bandwidth attributes as:

- **Source Value**: Fast, **Destination Value**: 2 Mbps
- **Source Value**: Ultra Fast, **Destination Value**: 10 Mbps

Based on the above mappings:

- If the source order has Fast as a value of the Speed attribute, the Bandwidth on the decomposed order is set to 2 Mbps.
- If the source order has Ultra Fast as a value of the Speed attribute, the Bandwidth of the decomposed order is set to 10 Mbps
- If the source order has Slow as a value of Speed attribute or any other value, no value will be set for the Bandwidth attribute, as the Slow attribute value has no mapping.

## Static Mapping Type

Static mapping enables you to explicitly specify any value to a selected destination attribute.