---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5cfec4a68e7caa1174b5237970ccf0b80c7c12aef3272af4c206510cfc9dcc17
title: Create an Object Field Alias
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/record_alerts_object_field_aliases.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.record_alerts_object_field_aliases.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f854bfa475ac6ce58b413487fa4b2596d3f1a15e627f0a35a35daacfea301cd5
description: Create a field alias for the field that triggers the record alert in the expression set. To use object fields as variables in expression sets, the fields must have field aliases defined.
products:
  - Manufacturing
release: "264"
---
# Create an Object Field Alias

Create a field alias for the field that triggers the record alert in the expression set. To use object fields as variables in expression sets, the fields must have field aliases defined.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1863e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1863e65 ">To configure an object field alias:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1863e65 ">
              <p>Rule Engine Designer</p>
              <p>AND</p>
              <p>Access Record Alerts for Business Rules
                Engine</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Industries Service Excellence</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Object and Field Aliases, and then select **Object and Field Aliases**.
2. Click **New**.
3. For User Type, select **Record Alert**.
4. For Create Field Aliases, select **New Object Aliases**.
5. Enter an object alias.
6. For Source Field Name, enter the name of the object that triggers the record alert.
7. For Field Aliases, enter a unique name for the field.
8. Save your changes.

#### See Also

- [Create a Record Alert Expression Set](https://help.salesforce.com/s/articleView?id=ind.record_alerts_create_expression_set.htm&release=264.0.0&type=5 "Using Business Rules Engine, build an expression set that triggers the Record Alert Template to show when a record meets the conditions in the expression set. You can also limit showing the alert only to users with a certain profile or role using the Get User Data element.")
- [Object and Field Alias Considerations](https://help.salesforce.com/s/articleView?id=ind.object_field_alias_considerations.htm&type=5&language=en_US)