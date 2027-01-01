---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 332dfa93d17e3c27e0ecfb31fe04d1484cdf3cabb110ec0f78c62b01c84aed6b
title: Create Attribute Definition for Insurance Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_define_product_attributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_define_product_attributes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 41d339c65642e76d1eefcfc55cd90327744cc111fd3a3602b6626c1de3ce52fb
description: Once you have picklists, define attributes to capture the characteristics of your insurance products. Attributes represent the details you evaluate during quoting and configuration. For example, Deductible and Limit are attributes of a coverage, while Age and Gender are attributes of a member.
products:
  - Insurance
release: "264"
---
# Create Attribute Definition for Insurance Products

Once you have picklists, define attributes to capture the characteristics of your insurance products. Attributes represent the details you evaluate during quoting and configuration. For example, Deductible and Limit are attributes of a coverage, while Age and Gender are attributes of a member.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d82321e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d82321e70 ">To create group benefits product model </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d82321e70 ">Product catalog management administrator</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Attribute Definitions**.
2. In the Attribute Definitions list view, click **New**.
3. In the New Attribute Definition window, enter these field values:
    
    - Label: Deductible
    - Source System ID: Deductible\_001
    - Data Type: Picklist
    - Picklist: Deductible
    - Required: Selected
    - Active: Selected
    - Description: Deductible amount for coverage
    - Help Text: Select deductible from standard values
4. Save your changes.

Repeat the same procedure to define definitions for the following attributes:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d82321e167">Data type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d82321e170">attribute definitions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Data type" class="slds-cell-wrap" style="vertical-align:top;" headers="d82321e167 ">Currency</td>

            <td data-label="attribute definitions" class="slds-cell-wrap" style="vertical-align:top;" headers="d82321e170 ">
              <ul>
                <li>Annual Out-of-Pocket Limit</li>

                <li>Out-Network Annual Out-of-Pocket Limit</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Data type" class="slds-cell-wrap" style="vertical-align:top;" headers="d82321e167 ">Number</td>

            <td data-label="attribute definitions" class="slds-cell-wrap" style="vertical-align:top;" headers="d82321e170 ">
              <ul>
                <li>Age</li>

                <li>Contact Number</li>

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
          <tr class="">
            <td data-label="Data type" class="slds-cell-wrap" style="vertical-align:top;" headers="d82321e167 ">Text</td>

            <td data-label="attribute definitions" class="slds-cell-wrap" style="vertical-align:top;" headers="d82321e170 ">
              <ul>
                <li>First Name</li>

                <li>Last Name</li>

                <li>E-mail</li>

                <li>State</li>

                <li>City</li>

                <li>Room Rent</li>

                <li>Limit</li>

                <li>ICU Fees</li>

                <li>Out-Network Room Rent limit</li>

                <li>Out-Network ICU Fees</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Data type" class="slds-cell-wrap" style="vertical-align:top;" headers="d82321e167 ">Percent</td>

            <td data-label="attribute definitions" class="slds-cell-wrap" style="vertical-align:top;" headers="d82321e170 ">
              <ul>
                <li>Doctor visit copay</li>

                <li>Diagnostic/ lab test copay</li>

                <li>Out-Network Diagnostic/ lab test copay</li>

                <li>Out-Network Doctor visit copay</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

We also need to create attribute definition of datatype picklist and map the corresponding picklist for the attribute definitions.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d82321e331">Picklist</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d82321e334">Attribute Definition</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Picklist" class="slds-cell-wrap" style="vertical-align:top;" headers="d82321e331 ">Limit</td>

            <td data-label="Attribute Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d82321e334 ">
              <ul>
                <li>In-Network Coverage Limit</li>

                <li>Out-Network Coverage Limit</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Picklist" class="slds-cell-wrap" style="vertical-align:top;" headers="d82321e331 ">Deductible</td>

            <td data-label="Attribute Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d82321e334 ">
              <ul>
                <li>In-Network Coverage Deductible</li>

                <li>Out-Network Coverage Deductible</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Picklist" class="slds-cell-wrap" style="vertical-align:top;" headers="d82321e331 ">Copay</td>

            <td data-label="Attribute Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d82321e334 ">
              <ul>
                <li>In-Network Coverage Copay</li>

                <li>Out-Network Coverage Copay</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Picklist" class="slds-cell-wrap" style="vertical-align:top;" headers="d82321e331 ">Coinsurance</td>

            <td data-label="Attribute Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d82321e334 ">
              <ul>
                <li>In-Network Coverage Coinsurance</li>

                <li>Out-Network Coverage Coinsurance</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Picklist" class="slds-cell-wrap" style="vertical-align:top;" headers="d82321e331 ">Number of Days Coverage</td>

            <td data-label="Attribute Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d82321e334 ">
              <ul>
                <li>In-Network Coverage Number of Days</li>

                <li>Out-Network Coverage Number of Days</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Picklist" class="slds-cell-wrap" style="vertical-align:top;" headers="d82321e331 ">Gender</td>

            <td data-label="Attribute Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d82321e334 ">
              <ul>
                <li>Gender</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Picklist" class="slds-cell-wrap" style="vertical-align:top;" headers="d82321e331 ">Marital Status</td>

            <td data-label="Attribute Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d82321e334 ">
              <ul>
                <li>Marital Status</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Picklist" class="slds-cell-wrap" style="vertical-align:top;" headers="d82321e331 ">Smoker Status</td>

            <td data-label="Attribute Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d82321e334 ">
              <ul>
                <li>Smoker Status</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Picklist" class="slds-cell-wrap" style="vertical-align:top;" headers="d82321e331 ">Association With Primary Member</td>

            <td data-label="Attribute Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d82321e334 ">
              <ul>
                <li>Association With Primary Member</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>