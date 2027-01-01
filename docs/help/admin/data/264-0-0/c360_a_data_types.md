---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c08db6c34db3013c5e8df814d6cc396ba4a2479dc988b999d733de52530109d
title: Data Types in Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_data_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_data_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b02e5495067f4fcf7422f6a01238a290237cbc101dacf6c0bdc0b5bdc7845207
description: Data 360 supports these data types.
products:
  - Data 360
release: "264"
---
# Data Types in Data 360

Data 360 supports these data types.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d74206e47">Data 360 BUSINESS Data Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d74206e50">Data 360 Base Data Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d74206e53">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Data 360 BUSINESS Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d74206e47 ">Boolean</td>

            <td data-label="Data 360 Base Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d74206e50 ">Boolean</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74206e53 ">
              <p dir="ltr">Possible values are ‘true’, ‘false’, and blank. </p>
              <p style="margin-bottom:0;" dir="ltr">Fields with boolean data type can’t be used as primary keys, record
                modified fields, and internal organization fields. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Data 360 BUSINESS Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d74206e47 ">Currency</td>

            <td data-label="Data 360 Base Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d74206e50 ">Currency</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74206e53 ">
              <p dir="ltr">Stores a currency value with a fixed scale of 38 and a precision of 18. </p>
              <p>You can use multiple currencies and change the default currency at any time. </p>
              <p dir="ltr">Each record is associated with a single currency type. In data lake
                objects (DLO) and data model objects (DMO) a system field captures the currency
                code associated with the currency values within a given record. The currency code
                is a three-character ISO code, such as USD, EUR, INR.</p>
              <p style="margin-bottom:0;" dir="ltr">You can’t use a currency field as a primary key or record modifier
                field for engagement data. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Data 360 BUSINESS Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d74206e47 ">Date_Only</td>

            <td data-label="Data 360 Base Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d74206e50 ">Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74206e53 ">
              <p dir="ltr">Holds the calendar date without a time part or time zone.</p>
              <p dir="ltr">Example: yyyy-MM-dd, where yyyy is the year, MM is the month ranging
                between 1–12, dd is the day ranging between 1–31.</p>
              <p dir="ltr">If the incoming data record includes a time part for a field configured
                as type date, the time part is ignored. For example, the value 01-01-2023 22:00:00
                UTC is ingested and stored as 01-01-2023.</p>
              <p style="margin-bottom:0;" dir="ltr">A value that can’t be parsed into a date is stored as a null value.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Data 360 BUSINESS Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d74206e47 ">Date</td>

            <td data-label="Data 360 Base Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d74206e50 ">Datetime/Timestamp</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74206e53 ">
              <p dir="ltr">Stores an instant in time expressed as a calendar date and time of
                day.</p>
              <p dir="ltr">A valid datetime must include the time part and time zone. If they’re
                not included, it’s inferred as 00:00:00 UTC. If the value can’t be parsed into a
                datetime, it’s stored as a null value.</p>
              <p style="margin-bottom:0;" dir="ltr">Abbreviated time zones like CST are considered ambiguous and aren’t
                part of the ISO8601 standard.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Data 360 BUSINESS Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d74206e47 ">Email</td>

            <td data-label="Data 360 Base Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d74206e50 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74206e53 ">
              <p dir="ltr">Stores email addresses. The email data type is modeled on the text
                data type. You can use any valid text value for ingestion into an email data type
                field. Data 360 doesn’t validate the format.</p>
              <p style="margin-bottom:0;" dir="ltr">You can explicitly
                choose the email data type for a source field if you want it to be treated as an
                email ID. You can use an email ID field as a primary key but not as an engagement
                date field.</p>
              <p style="margin-bottom:0;">Formula functions that work with text values accept email data type
                input. You can convert the text output from these formula functions into an email
                data type. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Data 360 BUSINESS Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d74206e47 ">Number</td>

            <td data-label="Data 360 Base Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d74206e50 ">Number</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74206e53 ">
              <p>Stores numbers with a fixed scale of 18 and a precision of 38.</p>
              <p dir="ltr">Scale is the count of digits to the right of the decimal point in a number.
                Precision is the total count of digits, regardless of the location of the decimal
                point. For example, the number 123.45 has a precision of 5 and a scale of 2.</p>
              <p style="margin-bottom:0;" dir="ltr">If an ingested number is out of the supported range or is a
                non-numerical value, a null value is stored.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Data 360 BUSINESS Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d74206e47 ">Percent</td>

            <td data-label="Data 360 Base Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d74206e50 ">Percent</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74206e53 ">
              <p dir="ltr">Holds percentage values. The percent data type is modeled on the number
                data type. Only valid numeric values are accepted for ingestion into a percent
                data type field.</p>
              <p dir="ltr">You can explicitly choose the percent data type for a source field if
                you want it to be treated as a percentage.</p>
              <p dir="ltr">You can use a percent data type field as a primary key but not as an
                engagement date field or internal organization field.</p>
              <p dir="ltr">Formula functions that work with number values accept the percent data
                type.</p>
              <p dir="ltr">Examples of valid values: 34, 87.232, -0.76523</p>
              <p style="margin-bottom:0;" dir="ltr">Examples of invalid values: 255%, 83.21 %, 25 Percent</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Data 360 BUSINESS Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d74206e47 ">Phone</td>

            <td data-label="Data 360 Base Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d74206e50 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74206e53 ">
              <p dir="ltr">Stores phone numbers. Data 360 doesn’t validate the format of the
                phone number. The phone data type is modeled on the text data type. Any valid text
                value is accepted for ingestion into a phone data type field.</p>
              <p style="margin-bottom:0;" dir="ltr">You
                can explicitly choose the phone data type for a source field if you want it to be
                treated as a phone number. You can use a phone number field as a primary key but
                not as an engagement date field.</p>
              <p style="margin-bottom:0;">Formula functions that work with text values
                accept phone data type input. You can convert the text output from these formula
                functions into a phone data type.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Data 360 BUSINESS Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d74206e47 ">Text</td>

            <td data-label="Data 360 Base Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d74206e50 ">Text/String</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74206e53 ">
              <p>Stores any kind of text data. It can contain both single-byte and multibyte
                characters that the locale supports.</p>
              <p dir="ltr">Zero length strings (“”) and no
                value are treated as empty strings.</p>
              <p style="margin-bottom:0;">You must make sure that text fields such as
                file name, wildcard, directory name, or formula syntax editor use ASCII characters.
                UTF-8 sometimes contains non-ASCII characters that aren’t guaranteed to work
                properly. Also, don't use <code>:</code> (colon) and <code> ' </code>(single
                quote) in file names and formulas. The maximum supported limit for Text field values
                is 31,072 characters. While this is the maximum limit that Data 360 is certified to
                support, it isn't a hard limit.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Data 360 BUSINESS Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d74206e47 ">URL</td>

            <td data-label="Data 360 Base Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d74206e50 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74206e53 ">
              <p dir="ltr">Stores URL values. Data 360 doesn’t parse or interpret the
                ingested URL value. It also doesn’t validate the value for correctness. Data 360
                doesn’t store any metadata related to the URL.</p>
              <p dir="ltr">You can explicitly
                choose the URL data type for a source field if you want it to be treated as a URL.
                You can use a URL field as a primary key but not as an engagement date
                field.</p>
              <p style="margin-bottom:0;" dir="ltr">The URL data type is modeled on the text data type. Any
                valid text value is accepted for ingestion into a URL data type field.</p>
              <p style="margin-bottom:0;">Formula
                functions that work with text values accept URL data type input. You can convert the
                text output from these formula functions into a URL data type.</p>
            </td>

          </tr>
        </tbody>
      </table>

For more information about formula functions, see [Supported Library Functions](https://help.salesforce.com/s/articleView?id=data.c360_a_supported_library_functions.htm&language=en_US&type=5).

When you create a data stream, Data 360 attempts to detect the data type of each field. When mapping a data lake object (DLO) to a data model object (DMO), the data type of the DLO field must match the data type of the DMO field. The only exception is that DLO fields with the Number data type can be mapped to DMO fields with the Text data type.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_tip.png)

Tip To review and confirm or change the auto-suggested data types, scroll to the far right of your window.

Fields detected as date or datetime also include a recommended date and time format based on the raw data. Review the types and formats carefully and modify if necessary. For more information, see [Date and Datetime Formats](https://help.salesforce.com/s/articleView?id=data.c360_a_data_types_and_date_formats.htm&release=264.0.0&type=5 "Data 360 supports date and datetime data types.").

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_important.png)

Important After creating a DLO, you can’t change the data types of its fields.

- **[Data Type Mappings Between Data 360 and Data Extensions](https://help.salesforce.com/s/articleView?id=data.c360_mapping_data_type_dc_mc.htm&release=264.0.0&type=5)**  
    Map the Data 360 data types to their corresponding data extension data types in Marketing Cloud Engagement.
- **[Data Type Compatibility in Data Federation](https://help.salesforce.com/s/articleView?id=data.c360_a_byol_data_federation_data_type_compatability.htm&release=264.0.0&type=5)**  
    When federating data from external sources, the source data is converted to the corresponding Data 360 data types. If the source data contains a data type that's not supported in Data 360, the column is ignored. During data stream creation, fields whose data types aren’t supported in Data 360 are listed under the Unsupported Fields tab. Array, struct, and other nested datatypes are not supported in data federation.
- **[Date and Datetime Formats](https://help.salesforce.com/s/articleView?id=data.c360_a_data_types_and_date_formats.htm&release=264.0.0&type=5)**  
    Data 360 supports date and datetime data types.