---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2999c26ad81e9197999706caeed16263712e5be8c9dca36759116033ae03342c
title: Map Salesforce External Object Fields to GraphQL Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/graphql_external_object_datatypes.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.graphql_external_object_datatypes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2e310271e4a970d47830d991b5ebdff71aceb4f2629d0f364f248cd3fcc501f6
description: When you map external object fields to GraphQL scalar types, you may want to optimize the type mapping for a better experience in Salesforce. For example, a String in the GraphQL schema can be mapped to a Picklist in Salesforce to improve data quality.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Map Salesforce External Object Fields to GraphQL Types

When you map external object fields to GraphQL scalar types, you may want to optimize the type mapping for a better experience in Salesforce. For example, a String in the GraphQL schema can be mapped to a Picklist in Salesforce to improve data quality.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic
            and Lightning Experience</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: <strong>Developer</strong> Edition</p>
            <p style="margin-bottom:0;">Available for an extra cost in:
              <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions
            </p>
          </td>

        </tr>
      </tbody>
    </table>

 
| GraphQL Scalar Type | Salesforce External Object Field Type |
| --- | --- |
| ID | Text |
| String | Text |
| Int | Number |
| Float | Number |
| Boolean | Checkbox |
| Enum | Picklist |
| Enum (List) | Picklist (Multi-select) |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note To map Enum and Enum (List) GraphQL types to picklist or multi-select picklist field types in Salesforce, your resolver must include code that converts enum values to match the values in your database.

Salesforce Connect adapter for GraphQL supports these type conversions.

- String (ISO 8601 Date) GraphQL type to Date Salesforce field type.
- String (ISO 8601 Date/Time) GraphQL type to Date/Time Salesforce field type.
- Int (epoch timestamp) GraphQL type to Date/Time Salesforce field type.
- Customized GraphQL scalar type to Text Salesforce field type.
- String GraphQL type to Picklist or Picklist (Multi-Select) Salesforce field types.

Mapping isn't supported for custom GraphQL object types.

## Mapping for AWS AppSync

This table lists the mapping of AWS AppSync scalars to external object field types in Salesforce.

 
| AWS AppSync Scalar Type | Salesforce External Object Field Type |
| --- | --- |
| AWSDate | Date |
| AWSTime | Time |
| AWSDateTime | Date/Time |
| AWSTimestamp | Number |
| AWSEmail | Email |
| AWSJSON | Text Area (Long) |
| AWSPhone | Phone |
| AWSURL | URL |
| AWSIPAddress | Text |

#### See Also

- [Custom Field Types](https://help.salesforce.com/s/articleView?id=custom_field_types.htm&language=en_US)
- [Salesforce Connect Adapter for GraphQL](https://help.salesforce.com/s/articleView?id=platform.graphql_adapter_about.htm&release=264.0.0&type=5 "GraphQL is a standard query language that allows applications to flexibly access required data and provides a modern way to integrate applications. Unlike traditional REST APIs, GraphQL provides granularity in specifying fields and relationships and is more efficient.")