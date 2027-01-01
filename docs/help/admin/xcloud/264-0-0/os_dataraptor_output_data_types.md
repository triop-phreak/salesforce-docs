---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b427bc5be7a59bddf12e3d78ceca94d694901b279f03118bf12fb169ea6d6ef0
title: Omnistudio Data Mapper Output Data Types (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_dataraptor_output_data_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_dataraptor_output_data_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5bca91c947cc54971ca3c486644dc1e53e315311ad4fdc56377d5d7345061e62
description: For the managed package runtime, many data types can be assigned to data in the Output JSON, including boolean, currency, string, various number and list types, and date formats.
products:
  - Omnistudio
release: "264"
---
# Omnistudio Data Mapper Output Data Types (Managed Package)

For the managed package runtime, many data types can be assigned to data in the Output JSON, including boolean, currency, string, various number and list types, and date formats.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

- Boolean
- Currency: Converts to Currency using the Salesforce org's currency code.
- CurrencyRounded: Converts to Currency, rounds the number, and removes the decimals.
- Double
- Integer
- JSON: Serialize as JSON. Omit if the transform output type is JSON unless you must embed JSON in JSON (unlikely)
- List<Double>
- List<Integer>
- List<Map>: Converts Map<String,Object> to List<Map<String, Object>>
- List<String>
- Number
- Number(3): Converts to a number with decimals where the decimal precision is specified in parentheses. For example, the output type Number(3) outputs a number with three decimals.
- Object: Deserializes a String as Map<String, Object> or List<Object>
- String: For handling and limitations, see [Primitive Data Types](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/langCon_apex_primitives.htm) in the Apex Developer Guide.
- Multi-Select: Convert to Salesforce multi-select string (semicolon-delimited list)
- Date: Details in the following table.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note

If you cast a list of values to a primitive type like Double, Integer, String, or Boolean, only the first element of the list is output.

The format of input Date values must be mm/dd/yyyy or ISO-compliant date-time (YYYY-MM-DD hh:mm:ss) with GMT times. You can format output date-time values using any of the [date-time templates supported by Oracle Java](https://docs.oracle.com/javase/7/docs/api/java/text/SimpleDateFormat.html). Specify the output format as a string argument to the DATE() output data type, for example:

```
Date("EEE, d MMM yyyy HH:mm:ss Z")
```

Here are examples of different output formats for the same date-time value.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57471e173">
            <p style="margin-bottom:0;">Format</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57471e179">
            <p style="margin-bottom:0;">Output</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d57471e173 ">
            <p style="margin-bottom:0;">Date(MM/dd/YYYY) (default)</p>
          </td>

          <td data-label="Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d57471e179 ">
            <p style="margin-bottom:0;">07/04/2001</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d57471e173 ">
            <p style="margin-bottom:0;">Date("yyyy.MMMMM.dd GGG hh:mm aaa")</p>
          </td>

          <td data-label="Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d57471e179 ">
            <p style="margin-bottom:0;">2001.July.04 AD 12:08 PM</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d57471e173 ">
            <p style="margin-bottom:0;">Date("EEE, d MMM yyyy HH:mm:ss Z")</p>
          </td>

          <td data-label="Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d57471e179 ">
            <p style="margin-bottom:0;">Wed, 4 Jul 2001 12:08:56 +0000</p>
          </td>

        </tr>
      </tbody>
    </table>