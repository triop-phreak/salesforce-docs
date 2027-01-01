---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f9ac64b2571c3bb22c7d7dcc88644766f637aeac9901b457f0dcf144e546a960
title: Create Field Sets and Custom Fields for Affiliation Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_affiliations_create_fields_and_field_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_affiliations_create_fields_and_field_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a7b51b890861b8a0a085fe00266ce6b662d91ebe45aec4d80f7012cfe7453462
description: Create the necessary field sets and custom fields on affiliation objects that are required to configure affiliation settings in the Admin Console.
products:
  - Life Sciences
release: "264"
---
# Create Field Sets and Custom Fields for Affiliation Settings

Create the necessary field sets and custom fields on affiliation objects that are required to configure affiliation settings in the Admin Console.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d160253e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d160253e68 ">To create custom fields and field sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d160253e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d160253e103">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d160253e106">task</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d160253e109">related admin console setting</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d160253e103 ">Provider Affiliation</td>

            <td data-label="task" class="slds-cell-wrap" style="vertical-align:top;" headers="d160253e106 ">Create a field set to uniquely identify provider affiliation records. </td>

            <td data-label="related admin console setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d160253e109 ">Provider Affiliation Unique Field Set</td>

          </tr>
          <tr class="">
            <td data-label="task" class="slds-cell-wrap" style="vertical-align:top;" headers="d160253e106 ">Create a field set to show a list of columns in the table view of
              affiliations.</td>

            <td data-label="related admin console setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d160253e109 ">Provider Affiliation Columns Field Set</td>

          </tr>
          <tr class="">
            <td data-label="task" class="slds-cell-wrap" style="vertical-align:top;" headers="d160253e106 ">Create a custom or formula field that stores value in hexadecimal format to show the
              color of connectors in the network view of affiliation. For example, #FF0000. </td>

            <td data-label="related admin console setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d160253e109 ">Connector Color Field</td>

          </tr>
          <tr class="">
            <td data-label="task" class="slds-cell-wrap" style="vertical-align:top;" headers="d160253e106 ">
              <p style="margin-bottom:0;" dir="ltr">Create a custom or formula field that stores numeric values to show the
                thickness of connectors in the network view of affiliation.</p>
            </td>

            <td data-label="related admin console setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d160253e109 ">Connector Thickness Field</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d160253e103 ">Account</td>

            <td data-label="task" class="slds-cell-wrap" style="vertical-align:top;" headers="d160253e106 ">Create a text field to search for an account in the table view of
              affiliations.</td>

            <td data-label="related admin console setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d160253e109 ">Account Search Field</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d160253e103 ">Provider Affiliation Product</td>

            <td data-label="task" class="slds-cell-wrap" style="vertical-align:top;" headers="d160253e106 ">
              <p>Create a field set to filter provider affiliations in the network view of
                affiliations. To enable product filter in network view, add the Product field. You can also
                include Provide Affiliation fields in the field set.</p>
              <p style="margin-bottom:0;">After you enable the Product filter,
                all the active products from the LifeSciMarketableProduct and the Product2 objects are
                shown the Product filter picklist in the Affiliation network view.</p>
            </td>

            <td data-label="related admin console setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d160253e109 ">Provider Affiliation Product Filters Field Set</td>

          </tr>
        </tbody>
      </table>

[Create a Custom Field](https://help.salesforce.com/s/articleView?id=platform.adding_fields.htm&type=5&language=en_US) and [Define Field Sets](https://help.salesforce.com/s/articleView?id=ind.os_define_a_field_set_180444.htm&type=5&language=en_US).

- **[Considerations for Affiliations Field Sets](https://help.salesforce.com/s/articleView?id=ind.lsc_affiliations_considerations_field_sets.htm&release=264.0.0&type=5)**  
    Make sure your implementation is successful by reviewing the considerations for affiliation field sets. These field sets directly control the appearance and functionality of the affiliation views, such as the columns in the table view and the filters in the network view. Understanding these limitations beforehand helps you tailor the experience for your users.