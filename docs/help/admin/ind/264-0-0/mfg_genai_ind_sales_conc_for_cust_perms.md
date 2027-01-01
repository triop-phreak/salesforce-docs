---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f42bf8472442c41c44f92e005ecdb7a984fd74df8e7fa50b882ea7e63580f8da
title: Configure User Permissions for Industries Sales Concierge for Customers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_genai_ind_sales_conc_for_cust_perms.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_genai_ind_sales_conc_for_cust_perms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 499e6bffe7f395372befcf07cdca0310b9eea6930fae6defc6247c60172eaee3
description: Assign permission sets to your Customer Community Plus users and admins, and grant the object permissions and field-level security that the agent’s service process requires.
products:
  - Manufacturing
release: "264"
---
# Configure User Permissions for Industries Sales Concierge for Customers

Assign permission sets to your Customer Community Plus users and admins, and grant the object permissions and field-level security that the agent’s service process requires.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and
                <strong>Developer</strong> Editions with the Agentforce for Manufacturing add-on or
                included in Agentforce 1 Manufacturing Edition. Requires each user to have the
                Agentforce for Manufacturing add-on to access the action.
              </p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d101244e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d101244e72 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d101244e72 ">
              <p>Assign Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Assign these permission sets to Customer Community Plus users.
    1. Manufacturing Foundation for Experience Cloud
    2. Criteria-Based Search and Filter for Experience Cloud
    3. Industry Service Excellence
    4. Partner Lead Management for Experience Cloud
    5. Prompt Template User
    6. Unified Catalog Community User
2. Assign these permission sets to admins who install and configure the agent.
    1. Manufacturing permission set license
    2. Industry Service Excellence
    3. Unified Catalog Admin
    4. Context Service Admin
    5. Context Service Runtime
3. On the Customer Community Plus user profile, grant these object permissions.
    
     
    | Object | Access |
    | --- | --- |
    | Case | Create, Read, and Edit |
    | Price Book | Read |
    | Appointment Topic Time Slot | Read |
    | Service Territory | Read |
    | Dealer Product Searchable Field | Read |
    | Work Type | Create, Read, and Edit |
4. Configure field-level security on the Customer Community Plus user profile for these objects and fields.
    
     
    | Object | Fields |
    | --- | --- |
    | Case | Case Source |
    | Dealer Product Searchable Field | All fields |
    | Quote | All fields |
    | Time Slot | Max Appointments |