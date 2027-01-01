---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7b662a5a687cfd2f9f5b1f50a46d41a3d24a7d84b4a0b4f12aeba29501ddb7d3
title: Dynamic Group Attribute Types in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_dynamic_group_attribute_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_dynamic_group_attribute_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: df3071bebac90d7e09de282ab20a76fa3b6f041e9504e4c29285bffdcfe64d22
description: There are seven supported attribute types.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Dynamic Group Attribute Types in B2C Commerce

There are seven supported attribute types.

```
Integer, Set-of-Int, Enum-of-Int, String, Set-of-String, Enum-of-String, Boolean, Date.
```

This table lists the possible condition values for each attribute type and how those conditions are evaluated.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d132270e44">Attribute type</th>
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d132270e47">Possible condition values</th>
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d132270e50">Condition evaluation</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Attribute type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d132270e44 ">String</td>

          <td data-label="Possible condition values" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d132270e47 ">
            <p>no value</p>
            <p style="margin-bottom:0;">multiple values</p>
          </td>

          <td data-label="Condition evaluation" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d132270e50 ">
            <p>existence check</p>
            <p>multiple condition values are evaluated with an OR semantic</p>
            <p style="margin-bottom:0;">all string operations are case insensitive. A string comparison "firstname
              is Mike" matches customers with first name "mike", "Mike" and "mIke"</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Attribute type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d132270e44 ">Int</td>

          <td data-label="Possible condition values" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d132270e47 ">
            <p>no value</p>
            <p style="margin-bottom:0;">single, numeric value</p>
          </td>

          <td data-label="Condition evaluation" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d132270e50 ">numeric evaluation or existence check</td>

        </tr>
        <tr class="">
          <td data-label="Attribute type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d132270e44 ">Boolean</td>

          <td data-label="Possible condition values" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d132270e47 ">no value</td>

          <td data-label="Condition evaluation" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d132270e50 ">boolean evaluation or existence check</td>

        </tr>
        <tr class="">
          <td data-label="Attribute type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d132270e44 ">Date</td>

          <td data-label="Possible condition values" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d132270e47 ">
            <p>no value</p>
            <p>single date value</p>
            <p>two date values for range check</p>
            <p style="margin-bottom:0;">no value for period check</p>
          </td>

          <td data-label="Condition evaluation" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d132270e50 ">date evaluation, range check or existence check</td>

        </tr>
        <tr class="">
          <td data-label="Attribute type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d132270e44 ">Set-of-String</td>

          <td data-label="Possible condition values" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d132270e47 ">
            <p>no value</p>
            <p>single value</p>
            <p style="margin-bottom:0;">multiple values</p>
          </td>

          <td data-label="Condition evaluation" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d132270e50 ">
            <p>existence check</p>
            <p>single condition value: the condition value is compared against any value in
              the value set until a match (OR semantic). For example, if a customer has
              three hobbies "Reading", "Sailing", "Diving", and condition is "hobby is
              Diving", the customer meets this condition.</p>
            <p style="margin-bottom:0;">multiple condition values: any condition value is compared against any
              values in the value set until a match (OR semantic).</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Attribute type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d132270e44 ">Enum-of-String (single selectable value)</td>

          <td data-label="Possible condition values" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d132270e47 ">
            <p>no value</p>
            <p style="margin-bottom:0;">single string value (one of the values from the enum value list)</p>
          </td>

          <td data-label="Condition evaluation" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d132270e50 ">
            <p>existence check</p>
            <p style="margin-bottom:0;">simple string comparison</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Attribute type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d132270e44 ">Enum-of-String (multi selectable value)</td>

          <td data-label="Possible condition values" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d132270e47 ">
            <p>no value</p>
            <p>single string value (one of the values from the enum value list)</p>
            <p style="margin-bottom:0;">multiple values (all from the enum value list)</p>
          </td>

          <td data-label="Condition evaluation" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d132270e50 ">
            <p>existence check</p>
            <p>single condition value: the condition value is compared against any value in
              the value set until a match (OR semantic). For example, if a customer has
              three hobbies "Reading", "Sailing", "Diving", and condition is "hobby is
              Diving", the customer meets this condition.</p>
            <p style="margin-bottom:0;">multiple condition values: any condition value is compared against any value
              in the value set until a match (OR semantic).</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Attribute type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d132270e44 ">Set-of-Int</td>

          <td data-label="Possible condition values" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d132270e47 ">
            <p>no value</p>
            <p style="margin-bottom:0;">single, numeric value</p>
          </td>

          <td data-label="Condition evaluation" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d132270e50 ">
            <p>existence check</p>
            <p style="margin-bottom:0;">the condition value is compared against any value in the value set until a
              match (OR semantic).</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Attribute type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d132270e44 ">Enum-of-Int (single selectable value)</td>

          <td data-label="Possible condition values" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d132270e47 ">
            <p>no value</p>
            <p style="margin-bottom:0;">single int value (one of the values from the enum value list)</p>
          </td>

          <td data-label="Condition evaluation" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d132270e50 ">
            <p>existence check</p>
            <p style="margin-bottom:0;">simple numeric comparison</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Attribute type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d132270e44 ">Enum-of-Int (multi selectable value)</td>

          <td data-label="Possible condition values" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d132270e47 ">
            <p>no value</p>
            <p style="margin-bottom:0;">-single value (one of the values from the enum value list)</p>
          </td>

          <td data-label="Condition evaluation" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d132270e50 ">
            <p>existence check</p>
            <p style="margin-bottom:0;">single condition value: the condition value is compared against any value in
              the value set until a match (OR semantic).</p>
          </td>

        </tr>
      </tbody>
    </table>

## Related Links

[Dynamic Customer Group Rules](https://help.salesforce.com/s/articleView?id=cc.b2c_dynamic_customer_group_rules.htm&release=264.0.0&type=5 "A dynamic customer group has exactly one rule with one or more conditions. A condition is an individual line in the editor, for example, Company equals ‘Salesforce’.")

[Creating a Dynamic Customer Group](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_a_dynamic_customer_group.htm&release=264.0.0&type=5 "A dynamic customer group is a group with changing membership. Membership is based on purchase history, profile, address, or active data. You can also base membership on membership in system and static customer groups. You can't base membership on dynamic customer groups.")