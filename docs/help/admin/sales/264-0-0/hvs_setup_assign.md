---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a75c8367aad8c36f17885b660cd71fcefe7a094bc2a8fd833052d3554f635586
title: Assign Permission Sets for Sales Engagement Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/hvs_setup_assign.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.hvs_setup_assign.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 334cf4da45f905caa1df3e4037a66dd6371c5e24a32e250930d35cc9be2e379f
description: Assign the permission sets for Sales Engagement. Also assign permission sets for optional features that are new to your Salesforce org, including Sales Dialer. You can also assign the permission set for full access to CRM Analytics dashboards.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Assign Permission Sets for Sales Engagement Users

Assign the permission sets for Sales Engagement. Also assign permission sets for optional features that are new to your Salesforce org, including Sales Dialer. You can also assign the permission set for full access to CRM Analytics dashboards.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with <a href="https://www.salesforce.com/sales/engagement-platform/" target="_blank">Sales Engagement</a>, which is included with Sales in <strong>Performance</strong>, <strong>Einstein 1</strong>, and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions. Sales Engagement is also available for an extra cost in Service and Lightning Platform.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d130223e83">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d130223e83 ">To set up Sales Engagement:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d130223e83 ">Customize Application AND Modify All Data</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Permission Sets in the Quick Find box, and then select **Permission Sets**.
2. Verify that the Sales Engagement permission sets and other relevant permission sets are available.
    
    - In Enterprise Edition, look for the Sales Engagement Cadence Creator, Sales Engagement Quick Cadence Creator, Sales Engagement User, and Sales Engagement Basic permissions.
    - In Unlimited and Performance Editions, look for the Sales Engagement Cadence Creator Included, Sales Engagement Quick Cadence Creator, and Sales Engagement User Included permissions. These permissions can only be assigned to users with the Salesforce standard user license.
    - In Professional Edition, look for the Sales Engagement Basic permission set.
    
    Salesforce orgs using Sales Engagement also get three CRM Analytics for Sales Cloud Sales Engagement licenses.
    
    If your company is using Lightning Dialer, also check for the Dialer Inbound, Dialer Outbound, and Dialer Minutes permission sets. If you want to use Einstein Conversation Insights, check for the Call Coaching User permission set.
3. Click each permission set you want to assign, and then click **Manage Assignments** to assign the permission set to users.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)
    
    Note You can also assign permission sets per user. From Setup, enter Users in the Quick Find box, and then select **Users**. Click the name of individual users. In the Permission Set Assignments related list, click **Edit Assignments**.
    
    We recommend that you make these assignments.
    
    - Assign the Sales Engagement User or Sales Engagement User Included permission set to sales reps.
    - Assign the Sales Engagement Cadence Creator or Sales Engagement Cadence Creator Included permission set to sales managers and reps who need to create cadences.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)
        
        Note If you have assigned users a cloned or custom permission set created before Spring ’23, you may need to add the Create and Edit Standard Cadences permission to the permission set again in Spring ’23.
    - Assign the Sales Engagement Quick Cadence Creator, Sales Engagement Cadence Creator, or Sales Engagement Cadence Creator Included permission set to sales managers and reps who need to create quick cadences.
    - Assign the Automated Action User permission to users who need to build their own processes to manage cadence targets they own.
    - Assign the three CRM Analytics for Sales Cloud Sales Engagement permission sets to users who need edit access to the Activities and Lead Scoring dashboards.
    - If you’ve turned on Limit Who Can Change Target Assignees in Setup, assign the Change Cadence Target Assignees permission to users who need to change target assignees.
    - Assign the Dialer permission sets to new Sales Dialer users.
    - Assign the Sales Engagement Conversation Insights permission set to sales managers who need to use Einstein Conversation Insights.
    - Assign the Sales Engagement Cadence Creator or Sales Engagement Cadence Creator Included permission set to users who need to create cadence folders. If they’ve been granted access, these users can edit folders shared with them and can manage other users’ access to the shared folder. These users can edit, and manage user access to, their private folders.
    - Assign the Sales Engagement User or Sales Engagement User Included permission set to users who need to view shared cadence folders. If they’ve been granted access, these users can edit folders shared with them and can manage other users’ access to the shared folder. These users can’t create folders, and they can’t create or edit cadences.
    - Assign the Sales Engagement Basic permission set to.users who will create quick cadences only.
    
    If you have users who accessed Sales Engagement through an add-on license In Performance or Unlimited Edition before Summer ’22, we recommend that you assign those users to the Sales Engagement User Included or Sales Engagement Cadence Creator Included permission, or custom permission set that includes one of them. To make these assignments, add the new permissions to your users before removing the old permissions. Beginning in Summer ’22, you can’t add users to the older Sales Engagement User or Sales Engagement Cadence Creator permissions.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)
    
    Note The Sales Engagement Cadence Creator (Enterprise Edition) and Sales Engagement Cadence Creator Included (Performance and Unlimited Editions) permission sets include all the permissions included with the Sales Engagement User (Enterprise Edition) and Sales Engagement User Included (Performance and Unlimited Editions) permission sets. There’s no need to apply both the Sales Engagement Cadence Creator and the Sales Engagement User permission sets to any single user.
    
    If you’re making changes that apply to both types of users, make sure to update both permission sets.