---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8a25016f1f98efba4b9fda7d99f736c835387a8d95c12088c84363de768bb2ee
title: Set Up Impact Analysis for Regulations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/business_compliance_suite_impact_analysis_set_up.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_impact_analysis_set_up.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 42d6bdd80dd3dad87e4cb09e176c64485777acec90a1de9b548eeeca58821409
description: Assign permissions, set up Data 360, and set up Einstein.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Set Up Impact Analysis for Regulations

Assign permissions, set up Data 360, and set up Einstein.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Industry Clouds, Sales Cloud, Service Cloud <a href="https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Process Compliance Navigator.">View editions availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d9989e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9989e67 ">To configure Process Compliance Navigator:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9989e67 ">Compliance Admin permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9989e67 ">To set up Data 360:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9989e67 ">Data Cloud org: Data Cloud Architect</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9989e67 ">To set up Data 360 for Compliance</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9989e67 ">Data Cloud Salesforce Connector permission set with Process Compliance Navigator Admin
              system permission</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9989e67 ">To set up Data 360 for Compliance</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9989e67 ">Data Cloud Salesforce Connector permission set with Process Compliance Navigator User
              system permission</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9989e67 ">To run Prompt Templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9989e67 ">
              <p>Prompt Template Manager</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Prompt Template User</p>
            </td>

          </tr>
        </tbody>
      </table>

1. [Set Up Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&language=en_US).
2. Set up Data 360.
    1. [Get Started Using Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_product_considerations.htm&language=en_US)
    2. [Plan your Data 360 Strategy.](https://help.salesforce.com/s/articleView?id=data.c360_a_plan_data_strategy.htm&language=en_US)
    3. [Create Data 360 Users and Assign Permissions](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_walkthrough.htm&language=en_US)
    4. [Turn On Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&language=en_US)
    5. [Manage Data Cloud Data Access Levels for Salesforce Users](https://help.salesforce.com/s/articleView?id=data.c360_a_data_access_levels_setting.htm&language=en_US)
    6. [Data 360 Standard Permission Sets](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&language=en_US)
    7. [Set Up the Salesforce CRM Connector](https://help.salesforce.com/s/articleView?id=data.c360_a_set_up_crm_connection.htm&language=en_US)
3. Update the Data 360 Salesforce Connector permission set.
    1. From Setup, find and select **Permission Sets**.
    2. Click **Data Cloud Salesforce Connector**, and then click **System Permissions**.
    3. Select **Process Compliance Navigator Admin User** and **Process Compliance Navigator User** permissions.
4. Set up the Governance Risk Compliance Data Kit.
    1. From Setup, find and select **Data Kit**.
    2. Click the **Governance Risk Compliance Data Kit**.
    3. Click **Data Kit Deploy** and enter your Org ID to deploy the Data Kit.
        
        The Governance Risk Compliance Data Kit contains objects, Search Indexes, Retrievers.