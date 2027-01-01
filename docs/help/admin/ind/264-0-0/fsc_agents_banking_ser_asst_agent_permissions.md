---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ed82341cdec90a3d35ccf4603e0a240960eb0f3c07b20560069035567b236d50
title: Configure Agent User Permissions for Banking Service Assistant
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_agents_banking_ser_asst_agent_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_agents_banking_ser_asst_agent_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f6d5824dcfefcb0e541dd2af2d23002393ccbedcca40ec0df3c5293d8ab03a27
description: Give your Agent user and end customer the access they need to handle banking service requests by assigning the required permission sets, object permissions, and system permissions.
products:
  - Financial Services
release: "264"
---
# Configure Agent User Permissions for Banking Service Assistant

Give your Agent user and end customer the access they need to handle banking service requests by assigning the required permission sets, object permissions, and system permissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Financial Services add-on license or included in Agentforce 1 Financial Services Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d266167e69">Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d266167e69 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d266167e69 ">
              <p>Assign Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d266167e69 ">To clone profiles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d266167e69 ">
              <p>Manage Profiles and Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Assign permission sets to the agent user.
    1. From Setup, in the Quick Find box, enter `Users`, and select **Users**.
    2. Find and select the **EinsteinServiceAgent User** record (the Einstein user created when you create the agent).
    3. Confirm the assigned user license is Einstein Agent and the assigned profile is Einstein Agent User.
    4. In the Permission Set Assignments section, click **Edit Assignments**.
    5. Select **Unified Catalog Agent**, **Context Service Runtime** and then click **Add**.
    6. Save your changes.
2. Assign object permissions.
    
    1. From Setup, in the Quick Find box, enter `Profiles`, and then select **Profiles**.
    2. Find the **Einstein Agent User** profile, and click **Clone**.
    3. Enter a name for the cloned profile, and click **Save**.
    4. Select your cloned profile, and click **Edit**.
    5. Under Standard Object Permissions, locate these objects and assign these permissions.
    
    | Permission | Object |
    | --- | --- |
    | Read, View All Records | Financial Account, Financial Account Party, Financial Account Transaction, Financial Account Balance, Account, Contact, Address, Case, Service Catalog Request, Service Catalog Item Dependency |
    | Read, View All Fields | Omni Process, Omni DataTransformationItems, Omni Process Elements, Dispute Reasons, Asynchronous Request Response Events OmniDataTransform (assign via a permission set if not available in the profile) |
    | Read, Create, Edit | Fund Transfer Request |
    | Read | Expression Set |
    | Read, Create, Edit, Update | Dispute, Dispute Items, Public Complaint |
    
    Save your changes.
3. [Create a Community user](https://help.salesforce.com/s/articleView?id=ind.v_contracts_create_a_customer_community_user_375158.htm&language=en_US) and assign **Financial Services For Customer Community, Next Gen Objects, Unified Catalog Community** permission sets.