---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6019e5fc12486ee4d2bfd8adbb3dc9a81806fe1ad50c8cc78b33594cf9c9870f
title: Post Upgrade Steps for Trade Promotion Management Winter ’24
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_upgrade_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_upgrade_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 766fda189b12a36d5603131630a39bff2a227284661188915b0e4c9efff176de
description: Customers upgrading to Trade Promotion Management Winter ’24 or later must follow these steps to be able to compare scenarios in a customer business plan and to add product attribute dimension meta data in real-time reporting.
products:
  - Consumer Goods
release: "264"
---
# Post Upgrade Steps for Trade Promotion Management Winter ’24

Customers upgrading to Trade Promotion Management Winter ’24 or later must follow these steps to be able to compare scenarios in a customer business plan and to add product attribute dimension meta data in real-time reporting.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d77743e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d77743e66 ">To add picklist values to an RTR Report Configuration object</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d77743e66 ">Admin</td>

          </tr>
        </tbody>
      </table>

1. From Setup, go to Object Manager, and then find and select **RTR Report Configuration**.
2. Click **Fields & Relationships**, and then click **Usage**.
3. In the Values grid, add the productattributes, intproductpartdim, and scenariocomparisonmeta values to the picklist on separate lines.
4. To update the fields of the values that you added with meaningful labels such as Report Product Attribute Metadata, Integration Product Part Dimension, and Scenario Comparison, click **Edit**.
5. Save your changes.