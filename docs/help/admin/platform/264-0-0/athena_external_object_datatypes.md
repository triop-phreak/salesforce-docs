---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 327b92a5a9f6f402f1ccbd66b1cc7d0c39ce488c75ea73cf629b1c7482a74848
title: Map Salesforce External Object Field to Amazon Athena Data Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/athena_external_object_datatypes.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.athena_external_object_datatypes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 68678c681b75270b45dc2749363b744d7a143fb1182b2f4f0bd02ce2f0b3f73e
description: External object fields of Salesforce Connect SQL adapter for Amazon Athena can be mapped to columns with scalar types such as strings and numbers. External object fields can’t be mapped to columns containing complex or nested data types such as an array, map, or struct.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Map Salesforce External Object Field to Amazon Athena Data Types

External object fields of Salesforce Connect SQL adapter for Amazon Athena can be mapped to columns with scalar types such as strings and numbers. External object fields can’t be mapped to columns containing complex or nested data types such as an array, map, or struct.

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

The table details the mappings between column types in Amazon Athena to external object field types in Salesforce.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:34.93975903614458%">
        <col style="width:65.06024096385542%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43131e75">Amazon Athena Data Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43131e78">Salesforce External Object Field Type </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Amazon Athena Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d43131e75 ">boolean</td>

          <td data-label="Salesforce External Object Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d43131e78 ">Checkbox</td>

        </tr>
        <tr class="">
          <td data-label="Amazon Athena Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d43131e75 ">tinyint, smallint, int and integer, bigint, double, float, decimal</td>

          <td data-label="Salesforce External Object Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d43131e78 ">
            <p>Number</p>
            <p style="margin-bottom:0;">Mapped to default precision and scale, which you can
              override.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Amazon Athena Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d43131e75 ">char</td>

          <td data-label="Salesforce External Object Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d43131e78 ">Text or Text Area</td>

        </tr>
        <tr class="">
          <td data-label="Amazon Athena Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d43131e75 ">varchar, string</td>

          <td data-label="Salesforce External Object Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d43131e78 ">Text, Text Area, or Text Area (Long) </td>

        </tr>
        <tr class="">
          <td data-label="Amazon Athena Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d43131e75 ">date</td>

          <td data-label="Salesforce External Object Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d43131e78 ">
            <p>Date</p>
            <p style="margin-bottom:0;">Supported format is YYYY-MM-DD</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Amazon Athena Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d43131e75 ">timestamp</td>

          <td data-label="Salesforce External Object Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d43131e78 ">
            <p>Date/Time</p>
            <p>Supported format is yyyy-MM-dd HH:mm:ss.f</p>
            <p style="margin-bottom:0;">For example,
              ‘2008-09-15 03:04:05.324'</p>
          </td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note For Time Salesforce field type, there isn’t an equivalent column type in Amazon Athena.

This mapping strategy is for Amazon Athena data types to some of the common field types of external objects in Salesforce.

- A char, string, or varchar data type that represents a phone, URL, Text, Text Area, Text Area (Long), or Email is stored as the corresponding Salesforce field type.
- A char, string, or varchar data type that represents a Picklist is rendered as Salesforce defined enumeration values. For Picklist (Multi-Select), it’s stored as comma-separated values of the selected choices.
- A decimal data type that represents a percent is stored as a numeric value of percent type.
- A decimal data type that represents currency is stored as a numeric value using the currency symbol configured for the Salesforce org.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note When you manually create fields for an external object, make sure that the mapped attributes are of a compatible type.

#### See Also

- [Data types in Amazon Athena](https://docs.aws.amazon.com/athena/latest/ug/data-types.html)
- [Custom Field Types](https://help.salesforce.com/s/articleView?id=custom_field_types.htm&language=en_US)
- [Salesforce Connect SQL Adapter for Amazon Athena](https://help.salesforce.com/s/articleView?id=platform.athena_adapter_about.htm&release=264.0.0&type=5 "Provide your users access to Amazon Athena’s capability to analyze data directly in Amazon Simple Storage Service (Amazon S3) and integrate AWS-hosted data in Salesforce applications.")