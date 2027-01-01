---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 03681af9452f9185d2ff401acfa1da769ceb59837e47260d15930820faa76082
title: Configure Extended Attributes for Product Classifications or Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_update_configuration_in_product_classification.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_update_configuration_in_product_classification.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e485ecb539e6333b5c1c9fd7c4808bcf8f46c1d85fd12c61d9b529167327551c
description: If you want the attribute to have the same behavior across all products inheriting the product classification, update the configuration in product classification. For example, configure First Name and Last Name as extended attributes on the Member classification so that every product based on this classification automatically inherits them.
products:
  - Insurance
release: "264"
---
# Configure Extended Attributes for Product Classifications or Products

If you want the attribute to have the same behavior across all products inheriting the product classification, update the configuration in product classification. For example, configure First Name and Last Name as extended attributes on the Member classification so that every product based on this classification automatically inherits them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d184921e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d184921e70 ">To create group benefits product model </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d184921e70 ">Product catalog management administrator</td>

          </tr>
        </tbody>
      </table>

1. Open the product classification or product where you want to configure the attribute.
2. Navigate to the Attributes tab.
3. In the Attributes section, click the down arrow next to an assigned attribute and click **Edit**.
4. In Reference Object, select the object to pull data from. For example, select GroupCensusMember.
    
    The reference field name dynamically populates the list of available fields on the selected object.
5. Select the field that you want to refer to for populating the attribute value. For example, select FirstName.
6. Mark the field as read only to prevent updates to the values fetched from reference object and fields.
7. Save your changes.

Repeat the same procedure for these attributes.

Product Classification: Group Summary

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d184921e159">reference object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d184921e162">Attribute</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d184921e165">Reference field name</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="reference object" class="slds-cell-wrap" rowspan="12" style="vertical-align:top;" headers="d184921e159 ">Group Census Group Class Summary</td>

            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d184921e162 ">Part Time Member Count</td>

            <td data-label="Reference field name" class="slds-cell-wrap" style="vertical-align:top;" headers="d184921e165 ">Part Time Member Count</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d184921e162 ">Full Time Member Count</td>

            <td data-label="Reference field name" class="slds-cell-wrap" style="vertical-align:top;" headers="d184921e165 ">Full Time Member Count</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d184921e162 ">Member Without Dependent Count</td>

            <td data-label="Reference field name" class="slds-cell-wrap" style="vertical-align:top;" headers="d184921e165 ">Member Without Dependent Count</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d184921e162 ">Member With Spouse Count</td>

            <td data-label="Reference field name" class="slds-cell-wrap" style="vertical-align:top;" headers="d184921e165 ">Member With Spouse Count</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d184921e162 ">Member With One Child Count</td>

            <td data-label="Reference field name" class="slds-cell-wrap" style="vertical-align:top;" headers="d184921e165 ">Member With One Child Count</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d184921e162 ">Member With More Than Two Children Count</td>

            <td data-label="Reference field name" class="slds-cell-wrap" style="vertical-align:top;" headers="d184921e165 ">Member With More Than Two Children Count</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d184921e162 ">Member With More Than One Child Count</td>

            <td data-label="Reference field name" class="slds-cell-wrap" style="vertical-align:top;" headers="d184921e165 ">Member With More Than One Child Count</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d184921e162 ">Member With Dependent Count</td>

            <td data-label="Reference field name" class="slds-cell-wrap" style="vertical-align:top;" headers="d184921e165 ">Member With Dependent Count</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d184921e162 ">Total Members</td>

            <td data-label="Reference field name" class="slds-cell-wrap" style="vertical-align:top;" headers="d184921e165 ">Total Members</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d184921e162 ">Total Dependents</td>

            <td data-label="Reference field name" class="slds-cell-wrap" style="vertical-align:top;" headers="d184921e165 ">Total Dependents</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d184921e162 ">Number of Primary Members</td>

            <td data-label="Reference field name" class="slds-cell-wrap" style="vertical-align:top;" headers="d184921e165 ">Number of Primary Members</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d184921e162 ">Group Census Group Class Summary Name</td>

            <td data-label="Reference field name" class="slds-cell-wrap" style="vertical-align:top;" headers="d184921e165 ">Group Census Group Class Summary Name</td>

          </tr>
        </tbody>
      </table>

Product Classification: Member

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note Before you begin, create a custom formula field on the Group Census Member sObject with data type Number that uses the Birthdate field and Date functions.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d184921e305">Reference object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d184921e308">attribute</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d184921e311">reference field name</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Reference object" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d184921e305 ">Group Census Member</td>

            <td data-label="attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d184921e308 ">First Name</td>

            <td data-label="reference field name" class="slds-cell-wrap" style="vertical-align:top;" headers="d184921e311 ">First Name</td>

          </tr>
          <tr class="">
            <td data-label="attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d184921e308 ">Last Name</td>

            <td data-label="reference field name" class="slds-cell-wrap" style="vertical-align:top;" headers="d184921e311 ">Last Name</td>

          </tr>
          <tr class="">
            <td data-label="attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d184921e308 ">Age</td>

            <td data-label="reference field name" class="slds-cell-wrap" style="vertical-align:top;" headers="d184921e311 ">Age</td>

          </tr>
          <tr class="">
            <td data-label="attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d184921e308 ">Gender</td>

            <td data-label="reference field name" class="slds-cell-wrap" style="vertical-align:top;" headers="d184921e311 ">Gender</td>

          </tr>
          <tr class="">
            <td data-label="attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d184921e308 ">Marital Status</td>

            <td data-label="reference field name" class="slds-cell-wrap" style="vertical-align:top;" headers="d184921e311 ">Marital Status</td>

          </tr>
          <tr class="">
            <td data-label="attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d184921e308 ">Smoker Status</td>

            <td data-label="reference field name" class="slds-cell-wrap" style="vertical-align:top;" headers="d184921e311 ">Smoker Status</td>

          </tr>
        </tbody>
      </table>