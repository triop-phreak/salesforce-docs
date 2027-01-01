---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1afb8922faa0a06e5df266a3b52e4b35384640519c540fcb7e712fa41e9dfa60
title: Additional Attributes in Business Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_business_contracts_additional_attributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_business_contracts_additional_attributes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: deee05dbafca6e3735335c7ce5b73036ec29f17d11c34a5ff3f95d45a8136fc3
description: This topic describes the additional attributes in business objects.
products:
  - Consumer Goods
release: "264"
---
# Additional Attributes in Business Objects

This topic describes the additional attributes in business objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions</td></tr></tbody></table>

## <nullable> Attribute

Use this attribute to define whether a simple property can have no value at all. The nullable attribute is maintained in business object, list item, and lookup object contracts. <nullable> an optional attribute and is part of the SimpleProperty node of these contracts. The attribute appears along with the other properties of the SimpleProperty node in the Properties grid.

Here are the prerequisites:

- The feature is enabled only if the DataSource=”internal” in the respective BO, LU, and LI contracts.
- If SimpleProperty is set to nullable="true", set the assigned table column to nullable="true".

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43256e74">Attribute</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43256e77">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43256e80">Required</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d43256e74 ">nullable</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43256e77 ">
              <p>The attribute can have these values: Empty, true, and false.</p>
              <ul>
                <li>True: SimpleProperty can be empty.</li>
                <li>False: SimpleProperty can’t be empty.</li>
              </ul>
              <p style="margin-bottom:0;">False is the default value.</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d43256e80 ">No</td>

          </tr>
        </tbody>
      </table>

## Storable Attribute

The storable attribute is maintained in business object, list item, and lookup object contracts. This is an optional attribute and is a part of the SimpleProperty node of the contract. The attribute is shown along with the other properties of the SimpleProperty node in the Properties grid of the business object contract.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43256e132">Attribute</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43256e135">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43256e138">Required</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d43256e132 ">storable</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43256e135 ">
              <p>Defines whether SimpleProperty can be stored in the database:</p>
              <ul>
                <li>True: SimpleProperty can be stored in the database.</li>
                <li>False: SimpleProperty can’t be stored in the database.</li>
              </ul>
              <p style="margin-bottom:0;">False is the default value.</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d43256e138 ">No</td>

          </tr>
        </tbody>
      </table>

## Events Attribute

A <SimpleProperty> element or a <ListObject> element can have an optional <Events> element. The <Events> element should contain at least one <Event> element.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43256e190">Attribute</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43256e193">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43256e196">Required</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d43256e190 ">name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43256e193 ">
              <p>Specifies the name of the event. These are the possible events.</p>
              <ul>
                <li>listItemChanged</li>
                <li>listItemChangedBatch</li>
              </ul>
              <p style="margin-bottom:0;">Up to two events can be added to a list object.</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d43256e196 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d43256e190 ">eventHandler</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43256e193 ">Specifies the name of the method of the business object. This method handles the
              events in the BO contract.</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d43256e196 ">Yes</td>

          </tr>
        </tbody>
      </table>