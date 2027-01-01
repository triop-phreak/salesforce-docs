---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 72c6d15f5b9c6b482af9c6737c62879bb71b3c9f0ee4851775a906809996f8e0
title: Configure Agent User Permissions for Agentforce Banking Service Customer Assistance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_agent_ser_cust_asst_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_cust_asst_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dbc994d70f1988d803a853c1831eb778fbd3b315f254c4a310d8859f43393789
description: Give your agent the access it needs to handle banking service requests by assigning the required permission sets, object permissions, and field-level security.
products:
  - Financial Services
release: "264"
---
# Configure Agent User Permissions for Agentforce Banking Service Customer Assistance

Give your agent the access it needs to handle banking service requests by assigning the required permission sets, object permissions, and field-level security.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d72071e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d72071e74 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d72071e74 ">
              <p>Assign Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d72071e74 ">To set field-level security:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d72071e74 ">
              <p>Manage Profiles and Permission Sets </p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;"> Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Assign permission set licenses.
    1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
    2. Find and select the **EinsteinServiceAgent User** record.
    3. Confirm the assigned user license is **Einstein Agent** and that the assigned profile is **Einstein Agent User**.
    4. Scroll down to the Permission Set Assignments section, and then click **Edit Assignments**.
    5. Under Available Permission Sets, select **FSC Service, Industry Service Excellence, Omnistudio User, and Rule Engine Runtime** permission sets, and then click **Add**.
    6. Save your changes.
2. Assign object permissions.
    1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
    2. Find the **Einstein Agent User** profile, and click **Clone**.
    3. Enter a name for the cloned profile, and click **Save**.
    4. Select your cloned profile, and click **Edit**.
    5. Under Standard Object Permissions, locate these objects and assign the Read, Create, Edit, and View All Records permissions.
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:100%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d72071e252">OBJECT</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="OBJECT" class="slds-cell-wrap" style="vertical-align:top;" headers="d72071e252 ">
                      <ul>
                        <li>Financial Account</li>

                        <li>Financial Account Party</li>

                        <li>Financial Account Transaction</li>

                        <li>Financial Account Balance</li>

                        <li>OmniProcess</li>

                        <li>OmniDataTransform</li>

                        <li>Expression Set</li>

                        <li>Case</li>

                        <li>Account</li>

                        <li>Contact</li>

                        <li>Service Catalog Request</li>

                        <li>Dispute</li>

                        <li>DisputeItem</li>

                        <li>Fund Transfer Request</li>

                      </ul>
                    </td>

                  </tr>
                </tbody>
              </table>
    6. Save your changes.
    7. From Setup, go to **Users**, select the agent user record, click **Edit**, and assign the cloned profile to the EinsteinServiceAgent user.
3. Configure field-level security for the Type field and the SubType field on the OmniProcess object.
    1. In Setup, go to **Object Manager**.
    2. In the Quick Find box, enter OmniProcess, and then select **OmniProcess**.
    3. Select **Fields & Relationships**.
    4. Select **Type**, and click **Set Field-Level Security**.
    5. Select **Visible** and deselect **Read-Only** for the profiles.
    6. Similarly, update field-level security for the SubType field on the OmniProcess object.
    7. Save your changes.