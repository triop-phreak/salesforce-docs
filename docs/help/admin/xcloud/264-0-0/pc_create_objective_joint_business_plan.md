---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 44a3945678ae1b9ac8545ad5f790b43dc0c83aefe8199db1d25d2ed2d27ed33c
title: Create an Objective to Track Joint Business Plan Goals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/pc_create_objective_joint_business_plan.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.pc_create_objective_joint_business_plan.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4c6990c192d240971b563a40c2714439cc6fdf58e65b17d2a011c06675aace04
description: Define a shared goal and use measurable results to align priorities and track progress with your customer.
products:
  - Partner Cloud
  - Cross Cloud
release: "264"
---
# Create an Objective to Track Joint Business Plan Goals

Define a shared goal and use measurable results to align priorities and track progress with your customer.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Agentforce 1 Sales Edition</strong> Editions with Sales</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d14125e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14125e72 ">To create objectives for joint business plans:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14125e72 ">Channel Manager</td>

          </tr>
        </tbody>
      </table>

Clear objectives keep your team and customer aligned on priorities and desired outcomes.

1. Open **Joint Business Plans**.
2. Click **New Objective**.
3. Enter the objective name and description.
4. Select the start and end dates.
    
    Salesforce uses this date range to select records.
5. Complete the **Measures** section.
    
    Salesforce provides predefined measures for channel partners. To define your own measure, select **Custom**.
    
    - Opportunity Revenue Targets
        
        Set sales revenue goals. Salesforce calculates the current value from the total Amount of the selected opportunities with a Stage of Closed Won.
        
        Opportunity Renewals Growth
        
        Set renewal revenue goals. Salesforce calculates the current value from the total Amount of the selected opportunities with a Type of Renewals and a Stage of Closed Won.
        
        Sales Pipeline Value
        
        View the total value of selected opportunities. Salesforce calculates the current value from the total Amount of selected opportunities for which Won and Closed are false.
        
        Enablement Programs Completed:
        
        View the total number of enablement programs that partners completed.
        
        Partner MDF Funds Claimed
        
        View the total amount of MDF funds that partners claimed. Salesforce calculates the current value from the total Partner Fund Claim Amount for claims with a Status of Approved.
6. Leave **View Accessible Records** turned on to include records that you can access.
7. To automatically link records that meet the calculation definition and unlink records that no longer meet it, turn on **Automatic Qualifying Record Management**.
8. Click **Save**.

Review the objective regularly to monitor its current value and progress toward the shared goal.