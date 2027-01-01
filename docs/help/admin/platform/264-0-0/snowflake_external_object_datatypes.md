---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e1d0e3543513815a658d1dbe571d17189058a85a5944815988b3c13f6a303430
title: Map Salesforce External Object Fields to Snowflake Data Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/snowflake_external_object_datatypes.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.snowflake_external_object_datatypes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2a402fdfbc72ce87ff3965e395cc583c0e9de368b59b664de87e2d7c7d3b92e5
description: External object fields can be mapped to Snowflake data table columns with scalar types such as strings and numbers. External object fields can’t be mapped to columns containing complex or semi-structured data types such as a variant, object, or array.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Map Salesforce External Object Fields to Snowflake Data Types

External object fields can be mapped to Snowflake data table columns with scalar types such as strings and numbers. External object fields can’t be mapped to columns containing complex or semi-structured data types such as a variant, object, or array.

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

This table details the mappings between column types in Snowflake and external object field types in Salesforce.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:34.93975903614458%">
        <col style="width:65.06024096385542%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d141788e75">Snowflake Data Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d141788e78">Salesforce External Object Field Type </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Snowflake Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d141788e75 ">BOOLEAN</td>

          <td data-label="Salesforce External Object Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d141788e78 ">Checkbox</td>

        </tr>
        <tr class="">
          <td data-label="Snowflake Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d141788e75 ">NUMBER, DECIMAL, NUMERIC, INT, INTEGER, BIGINT, SMALLINT, TINYINT, BYTEINT,
            FLOAT, FLOAT4, FLOAT8, DOUBLE, DOUBLE PRECISION, REAL</td>

          <td data-label="Salesforce External Object Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d141788e78 ">
            <p>Number</p>
            <p style="margin-bottom:0;">For simplicity, Snowflake exposes all numeric columns in a consistent
              way that maps to Number fields in Salesforce. To align fields across Snowflake and
              Salesforce, match the precision and scale carefully based on your data and the
              column definition.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Snowflake Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d141788e75 ">STRING, TEXT, VARCHAR, CHAR, CHARACTER</td>

          <td data-label="Salesforce External Object Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d141788e78 ">
            <p>Text, Text Area, Text Area (Long), Phone, Email, URL, Picklist, and Picklist
              (Multi-Select)</p>
            <p>If you map Snowflake data to Picklist or Picklist (Multi-Select)
              field types in Salesforce, ensure that values are in a picklist value set and that
              multi-select picklist values are separated by a semicolon.</p>
            <p style="margin-bottom:0;">Any Snowflake
              column defined with a maximum length greater than 255 (for example, VARCHAR(256) or
              VARCHAR(16777216)) is automatically mapped to the Text Area (Long) type during
              sync.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Snowflake Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d141788e75 ">DATE</td>

          <td data-label="Salesforce External Object Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d141788e78 ">Date</td>

        </tr>
        <tr class="">
          <td data-label="Snowflake Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d141788e75 ">TIME</td>

          <td data-label="Salesforce External Object Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d141788e78 ">Time</td>

        </tr>
        <tr class="">
          <td data-label="Snowflake Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d141788e75 ">DATETIME, TIMESTAMP, TIMESTAMP_LTZ, TIMESTAMP_NTZ, TIMESTAMP_TZ</td>

          <td data-label="Salesforce External Object Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d141788e78 ">
            <p>Date/Time</p>
            <p style="margin-bottom:0;">Data stored in DATETIME and TIMESTAMP fields without a timezone in
              Snowflake is interpreted in Coordinated Universal Time (UTC) in Salesforce.
              Salesforce users see these dates in their locale’s timezone.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Snowflake Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d141788e75 ">GEOGRAPHY</td>

          <td data-label="Salesforce External Object Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d141788e78 ">Text</td>

        </tr>
      </tbody>
    </table>

This mapping strategy is for Snowflake data types to some of the common field types of external objects in Salesforce.

- A CHAR, STRING, or VARCHAR data type that represents a Phone, URL, Text, Text Area, Text Area (Long), or Email is stored as the corresponding Salesforce field type.
- A CHAR, STRING, or VARCHAR data type that represents a Picklist is rendered as Salesforce-defined enumeration values. For Picklist (Multi-Select), it’s stored as semicolon-separated values of the selected choices.
- A decimal data type that represents a percent is stored as a numeric value of the percent type.
- A decimal data type that represents currency is stored as a numeric value using the currency symbol configured for the Salesforce org.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note When you create fields for an external object manually, make sure the mapped attributes are of a compatible type.

#### See Also

- [Snowflake Documentation: Summary of Data Types](https://docs.snowflake.com/en/sql-reference/intro-summary-data-types)
- [Custom Field Types](https://help.salesforce.com/s/articleView?id=custom_field_types.htm&language=en_US)
- [Salesforce Connect SQL Adapter for Snowflake](https://help.salesforce.com/s/articleView?id=platform.snowflake_sql_adapter_about.htm&release=264.0.0&type=5 "Query structured data stored in Snowflake and combine it with the customer 360-degree view captured in Salesforce.")