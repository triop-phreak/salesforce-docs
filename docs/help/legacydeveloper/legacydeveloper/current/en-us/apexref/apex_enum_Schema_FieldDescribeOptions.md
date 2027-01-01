---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: dae7101cdb342179ebe998e273861121bf71f18df9c0fefbd61039ad17848bac
title: FieldDescribeOptions Enum
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_enum_Schema_FieldDescribeOptions.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_enum_Schema_FieldDescribeOptions.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 602d94335fd0097d35943e4b7475025a4133677e67917a0530abb88f6e767d1f
description: A Schema.FieldDescribeOptions enum value is a parameter in the SObjectType.getDescribe method.
---
# FieldDescribeOptions Enum

A Schema.FieldDescribeOptions enum value is a parameter in the SObjectType.getDescribe method.

## Usage

For more information about the method using this enum, see [getDescribe(options)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Schema_SObjectField.htm#apex_Schema_SObjectField_getDescribe_2 "Returns the describe field result for this field. This method also provides an option to get all the describe field results for an object.").

## Enum Values

The following are the values of the Schema.FieldDescribeOptions enum.

<table class="featureTable sort_table" summary="">


          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader  " id="d1514122e78">Value</th>

              <th class="featureTableHeader  " id="d1514122e81">Description</th>

            </tr>

          </thead>

          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d1514122e78" data-title="Value"><samp class="codeph apex_code">DEFAULT</samp></td>

              <td class="entry" headers="d1514122e81" data-title="Description">Compute context-specific, describe field results.</td>

            </tr>

            <tr>
              <td class="entry" headers="d1514122e78" data-title="Value"><samp class="codeph apex_code">FULL_DESCRIBE</samp></td>

              <td class="entry" headers="d1514122e81" data-title="Description">
                <p class="p">Compute all aspects of describe field results.</p>

              </td>

            </tr>

          </tbody>

        </table>