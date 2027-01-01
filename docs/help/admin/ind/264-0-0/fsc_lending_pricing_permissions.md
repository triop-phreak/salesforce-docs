---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c5544684a70d409b6046b7c159c78b3f75c6aefd2f357cef7015dac0f724ece6
title: Assign Permissions and Set Up Pricing for Digital Origination for Lending
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_pricing_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_pricing_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3fcee5eb10434f098e059a7588fb1be648d6e6a50a221285042a7d7edf46b440
description: Assign the Digital Lending, Salesforce Pricing, and Business Rules Engine permissions.
products:
  - Financial Services
release: "264"
---
# Assign Permissions and Set Up Pricing for Digital Origination for Lending

Assign the Digital Lending, Salesforce Pricing, and Business Rules Engine permissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d300440e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d300440e69 ">To set up Digital Origination for Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d300440e69 ">
              <p style="margin-bottom:0;">Digital Lending permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d300440e69 ">To create, read, update, and delete all design time pricing objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d300440e69 ">Salesforce Pricing Design Time</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d300440e69 ">To grant read access for all run-time pricing features:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d300440e69 ">Salesforce Pricing Run Time</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d300440e69 ">To use Business Rules Engine:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d300440e69 ">Rule Engine Designer</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d300440e69 ">To run Business Rules Engine:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d300440e69 ">Rule Engine User</td>

          </tr>
        </tbody>
      </table>

1. Assign the Digital Lending permission sets to the users.
    1. From Setup, in the Quick Find box, enter Permission Sets, and then click **Permission Sets**.
    2. Select the **Digital Lending** permission set.
    3. Click **Manage Assignments**, and then click **Add Assignments**.
    4. Select each user who uses the feature, and then click **Assign**.
2. Turn On [Salesforce Pricing](https://help.salesforce.com/s/articleView?id=ind.pricing_turn_on_salesforce_pricing.htm&language=en_US).
3. Complete the steps in [Discover and Explore](https://help.salesforce.com/s/articleView?id=ind.pricing_discover_and_explore.htm&language=en_US).
4. Complete the steps in [Salesforce Pricing Setup](https://help.salesforce.com/s/articleView?id=ind.pricing_set_up_salesforce_pricing.htm&language=en_US).
5. Complete the steps to [Set Up Business Rules Engine](https://help.salesforce.com/s/articleView?id=ind.set_up_business_rules_engine.htm&language=en_US)