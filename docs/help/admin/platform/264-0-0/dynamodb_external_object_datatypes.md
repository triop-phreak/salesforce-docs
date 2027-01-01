---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dc610c1f9e1a795fed474135b3171e013598c4efb5f38027fa728f22e127df7d
title: Map Salesforce External Object Field to DynamoDB Attributes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/dynamodb_external_object_datatypes.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.dynamodb_external_object_datatypes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c730c6e23fd81534d5e5730b9d4d50a73a92667e8eb5092e09381dc6bbb94e8d
description: External object fields of Salesforce Connect Adapter for Amazon DynamoDB can be mapped to attributes of string, number, and boolean scalar types. If an attribute of string type that represents a date or a timestamp is mapped to an external object field, then date, dateTime, or time must be stored in ISO 8601 format.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Map Salesforce External Object Field to DynamoDB Attributes

External object fields of Salesforce Connect Adapter for Amazon DynamoDB can be mapped to attributes of string, number, and boolean scalar types. If an attribute of string type that represents a date or a timestamp is mapped to an external object field, then date, dateTime, or time must be stored in ISO 8601 format.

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

This table lists Amazon DynamoDB attribute types supported for field types of external objects in Salesforce.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:14.684287812041116%">
        <col style="width:29.809104258443465%">
        <col style="width:55.50660792951542%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d130119e77">Amazon DynamoDB Shorthand Data Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d130119e80">Amazon DynamoDB Data Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d130119e83">Salesforce External Object Field Type </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Amazon DynamoDB Shorthand Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d130119e77 ">S</td>

          <td data-label="Amazon DynamoDB Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d130119e80 ">String</td>

          <td data-label="Salesforce External Object Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d130119e83 ">
            <p>Text</p>
            <p style="margin-bottom:0;">Mapped as is.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Amazon DynamoDB Shorthand Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d130119e77 ">N</td>

          <td data-label="Amazon DynamoDB Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d130119e80 ">Number</td>

          <td data-label="Salesforce External Object Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d130119e83 ">
            <p>Number</p>
            <p style="margin-bottom:0;">Mapped to default precision and scale, which you can
              override.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Amazon DynamoDB Shorthand Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d130119e77 ">BOOL</td>

          <td data-label="Amazon DynamoDB Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d130119e80 ">Boolean</td>

          <td data-label="Salesforce External Object Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d130119e83 ">
            <p>Checkbox</p>
            <p style="margin-bottom:0;">Mapped as is.</p>
          </td>

        </tr>
      </tbody>
    </table>

Following is the mapping strategy of Amazon DynamoDB attribute types to some of the common field types of external objects in Salesforce:

- An attribute of string type that represents a date or dateTime is stored in ISO 8601 format.
- An attribute of string type that represents a time is stored in a format used by TIMEVALUE() or TEXT() function.
- An attribute of number type that represents currency is stored as a numeric value using the currency symbol configured for the Salesforce org.
- An attribute of string type that represents a picklist is rendered as Salesforce defined enumeration values. For picklist (multi-select), it is stored as comma-separated values of the selected choices.
- An attribute of number type that represents a percent is stored as a numeric value of percent type.
- An attribute of string type that represents a phone, URL, textarea, or email is stored as the corresponding Salesforce field type.

External object fields cannot be mapped to these attributes types:

- Scalar Types: Binary, Null
- Document Types: Map, List
- Sets of number, string, or binary values

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note When you manually create fields for an external object, make sure the mapped attributes are of a compatible type.

#### See Also

- [_Amazon DynamoDB Developer Guide_: Data Types](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.NamingRulesDataTypes.html#HowItWorks.DataTypes)
- [Custom Field Types](https://help.salesforce.com/s/articleView?id=custom_field_types.htm&language=en_US)
- [Salesforce Connect Adapter for Amazon DynamoDB](https://help.salesforce.com/s/articleView?id=platform.dynamodb_adapter_about.htm&release=264.0.0&type=5 "Connect to Amazon DynamoDB to access and integrate DynamoDB data into Salesforce applications. With this adapter, take advantage of the flexible data storage capabilities of Amazon DynamoDB that provides fast and predictable performance combined with customer 360-degree view captured in Salesforce.")