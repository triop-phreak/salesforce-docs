---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d3ad6f1f8e1b4ac500e9690aacb94a265c26f025e0ecab4f1f8d956486e4df66
title: Organize Insurance Attributes with Categories
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_organize_attributes_with_categories.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_organize_attributes_with_categories.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1d247527922edca0b5236a38d0520fb99790107d1e16dfcd7cdcb14ea993bb24
description: Attribute categories are optional, but they help organize large sets of attributes into meaningful groups. For example, you can group First Name, Last Name, Age, Gender, and Marital Status under a category called Personal Information. This makes it easier to manage and assign attributes to product classifications.
products:
  - Insurance
release: "264"
---
# Organize Insurance Attributes with Categories

Attribute categories are optional, but they help organize large sets of attributes into meaningful groups. For example, you can group First Name, Last Name, Age, Gender, and Marital Status under a category called Personal Information. This makes it easier to manage and assign attributes to product classifications.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d255586e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d255586e70 ">To create group benefits product model </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d255586e70 ">Product catalog management administrator</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Attribute Categories**.
2. In the list view, click **New**.
3. In the New Attribute Category window, enter these field values:
    
    - Name: Personal Information
    - Code: PersonalInfo
    - Description: Demographic details for members
4. Save your changes.
5. Navigate to the Related tab.
6. In the Attributes section, click **Assign**.
7. Search for and select attributes such as First Name, Last Name, Age, Gender, Marital Status, Smoker Status, and click **Assign**.

Repeat the same procedure for other attribute categories.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d255586e176">Attribute Category</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d255586e179">Attributes</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Attribute Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d255586e176 ">Contact Information</td>

            <td data-label="Attributes" class="slds-cell-wrap" style="vertical-align:top;" headers="d255586e179 ">
              <ul>
                <li>E-Mail</li>

                <li>State</li>

                <li>City</li>

                <li>Contact Number</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d255586e176 ">In-Network Coverage Terms</td>

            <td data-label="Attributes" class="slds-cell-wrap" style="vertical-align:top;" headers="d255586e179 ">
              <ul>
                <li>Room Rent Limit</li>

                <li>ICU Fees</li>

                <li>In-Network Limit</li>

                <li>In-Network Deductible</li>

                <li>In-Network Copay</li>

                <li>In-Network Coinsurance</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d255586e176 ">Out-Network Coverage Terms</td>

            <td data-label="Attributes" class="slds-cell-wrap" style="vertical-align:top;" headers="d255586e179 ">
              <ul>
                <li>Out-Network Room Rent Limit</li>

                <li>Out-Network ICU Fees</li>

                <li>Out-Network Limit</li>

                <li>Out-Network Deductible</li>

                <li>Out-Network Copay</li>

                <li>Out-Network Coinsurance</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d255586e176 ">Summary Reference Record</td>

            <td data-label="Attributes" class="slds-cell-wrap" style="vertical-align:top;" headers="d255586e179 ">
              <ul>
                <li>Group Census Group Class Summary Name</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d255586e176 ">Summary Information</td>

            <td data-label="Attributes" class="slds-cell-wrap" style="vertical-align:top;" headers="d255586e179 ">
              <ul>
                <li>Part Time Member Count</li>

                <li>Full Time Member Count</li>

                <li>Member Without Dependent Count</li>

                <li>Member With Spouse Count</li>

                <li>Member With One Child Count</li>

                <li>Member With More Than Two Children Count</li>

                <li>Member With More Than One Child Count</li>

                <li>Member With Dependent Count</li>

                <li>Total Members</li>

                <li>Total Dependents</li>

                <li>Number of Primary Members</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>