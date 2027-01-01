---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fb6e61066466c2cabe313e43b5ffc242bb42e89e14f198f75185df667fae36ab
title: Create a Contact and Use a Formula
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_create_a_contact_and_use_a_formula_47232.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_contact_and_use_a_formula_47232.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0f395962e95312296097057b7ba1acd32bbccd451711f770505ae0ba4ad8b319
description: A common task for an Omnistudio Data Mapper Load is to create a record in a Salesforce object. Depending on the source data, the input might need light cleanup or a check for a particular field status. In this example, the Data Mapper load creates a record in the Contact object and sets the Authorized field to true if the contact is over 18 years old.
products:
  - Omnistudio
release: "264"
---
# Create a Contact and Use a Formula

A common task for an Omnistudio Data Mapper Load is to create a record in a Salesforce object. Depending on the source data, the input might need light cleanup or a check for a particular field status. In this example, the Data Mapper load creates a record in the Contact object and sets the Authorized field to true if the contact is over 18 years old.

The input JSON for this example includes the contact details, and the data is in expected formats. But the names aren't the same as the Contact fields. In this scenario, a custom checkbox field named Authorized is added to the Contact object as Authorized\_\_c and to the Contact layout.

```json
{
   "ContactDetails": { 
      "Birthdate": "10/10/1954",
      "LastName": "Singh", 
      "Telephone": "5106345789", 
      "FirstName": "Sanjay" 
   } 
}
```

## Create Settings

| Field | value | notes |
| --- | --- | --- |
| Interface Type | Load |   |
| Input Type | JSON | In this example, the input is provided as JSON and not pulled from another source. |
| Output Type | sObject |   |

## Object Settings

Click + and select Contact.

## Mapping Settings

Map data from the input JSON to the target Salesforce object and field. If you’re using the designer on a managed package, click **Fields**. See [Configure an Omnistudio Data Mapper Load](https://help.salesforce.com/s/articleView?id=xcloud.os_object_field_mapping_47137.htm&release=264.0.0&type=5 "Configure a Data Mapper Load by specifying the object type and filters. To enhance the performance of the Data Mapper Load, you can define formulas, add fields to write data to, and configure additional properties.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43630e125">
              <p style="margin-bottom:0;">Input JSON Path</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43630e131">
              <p style="margin-bottom:0;">Domain Object Field</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input JSON Path" class="slds-cell-wrap" style="vertical-align:top;" headers="d43630e125 ">
              <p style="margin-bottom:0;">ContactDetails:Authorized</p>
            </td>

            <td data-label="Domain Object Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d43630e131 ">
              <p style="margin-bottom:0;">Authorized__c</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input JSON Path" class="slds-cell-wrap" style="vertical-align:top;" headers="d43630e125 ">
              <p style="margin-bottom:0;">ContactDetails:Birthdate</p>
            </td>

            <td data-label="Domain Object Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d43630e131 ">
              <p style="margin-bottom:0;">Birthdate</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input JSON Path" class="slds-cell-wrap" style="vertical-align:top;" headers="d43630e125 ">
              <p style="margin-bottom:0;">ContactDetails:FirstName</p>
            </td>

            <td data-label="Domain Object Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d43630e131 ">
              <p style="margin-bottom:0;">FirstName</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input JSON Path" class="slds-cell-wrap" style="vertical-align:top;" headers="d43630e125 ">
              <p style="margin-bottom:0;">ContactDetails:LastName</p>
            </td>

            <td data-label="Domain Object Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d43630e131 ">
              <p style="margin-bottom:0;">LastName</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input JSON Path" class="slds-cell-wrap" style="vertical-align:top;" headers="d43630e125 ">
              <p style="margin-bottom:0;">ContactDetails:Telephone</p>
            </td>

            <td data-label="Domain Object Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d43630e131 ">
              <p style="margin-bottom:0;">Phone</p>
            </td>

          </tr>
        </tbody>
      </table>

## Formula Settings

Click **Formula**, and define a formula for the Data Mapper Load. See [Use Formulas in Omnistudio Data Mappers](https://help.salesforce.com/s/articleView?id=xcloud.os_use_formulas_in_dataraptors_47540.htm&release=264.0.0&type=5 "To add data to the output of a Data Mapper, define formulas. Several types of Data Mappers (Extract, Transform, and Load) support formulas. When you define a formula, you map its output to the output JSON (for extracts and transforms) or Salesforce object field (for loads).").

- **Formula**: `IF(AGE(ContactDetails:Birthdate) > 18, "true", "false")`
- **Formula Result Path**: `ContactDetails:Authorized`

## Load Preview

In Preview, enter the sample JSON as input.

```json
{
   "ContactDetails": { 
      "Birthdate": "10/10/1954",
      "LastName": "MyLastName", 
      "Telephone": "5106345789", 
      "FirstName": "MyFirstName" 
   } 
}
```

After you execute the sample Data Mapper in Preview, a link to the object is displayed in the Objects Created pane. Click the link and verify that the Authorized checkbox is checked only if the contact is over 18 years old. (The field might be visible only in edit mode.)