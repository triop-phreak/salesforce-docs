---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 08360e6c44941005081bc84f307ff18512e6bdb3f2b918bb20bba75aa7b3bf89
title: Assign Conversation Insights Permission Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/ci_setup_assign_perm_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.ci_setup_assign_perm_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2c88e63c9fc48f477d7c35e7d2f5aa5c03abebc405bbd9cdd15f8624b9deae22
description: Assign the permission sets for Einstein Conversation Insights from Setup.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Assign Conversation Insights Permission Sets

Assign the permission sets for Einstein Conversation Insights from Setup.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Einstein Conversation Insights, which is available in <strong>Starter</strong>, <strong>Pro</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Agentforce 1 Sales</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d127294e74">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d127294e74 ">To enable Einstein Conversation Insights:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d127294e74 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

Calls placed before users are assigned ECI permission sets are not processed, and the recordings are not available on voice and video call records.

1. From Setup, enter Permission Sets in the Quick Find box, and then select **Permission Sets**.
2. Verify that the permission sets for Conversation Insights are available.
3. Click each permission set that you want to assign, and then click **Manage Assignments** to assign the permission set to users.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)
    
    Note You can also assign permission sets per user. From Setup, enter Users in the Quick Find box, and then select **Users**. Click the name of individual users. In the Permission Set Assignments related list, click **Edit Assignments**.
    
    We recommend that you make these assignments.
    
    - If you’re using Sales Enterprise Edition, you can access 10 Einstein Conversation Insights Standard permission sets.
    - If you have a Sales Engagement license, assign the Sales Engagement Conversation Insights permission set to Sales Engagement users who need access to sales insights.
    - If you have an Enablement license, assign the Conversation Insights for Sales or Conversation Insights for Service permission set to these users:
        - Enablement admins who want to incorporate ECI video calls into programs
        - Enablement users who are assigned to programs that include ECI conversation outcomes or milestones
    - If you have a Sales Unlimited or Sales Performance license, assign the Einstein Conversation Insights Included or Sales Cloud Included Bundle permission set to users who need access to sales insights. These permission sets can be assigned to the [Salesforce standard user license](https://help.salesforce.com/s/articleView?id=platform.users_license_types_available.htm&type=5&language=en_US) only.
    - If you have standalone access:
        - Assign the Conversation Insights for Sales permission set to non-Sales Engagement users who need access to sales insights.
        - Assign the Conversation Insights for Service permission set to users who need access to service insights. This permission set is not supported for use with Aircall, Amazon Connect with Salesforce Voice, Dialpad, or RingCentral. (To use Amazon Connect with Salesforce Voice, assign the Conversation Insights for Sales permission set.)
    - To edit voice call records, Sales Dialer or Salesforce Voice permissions are required. This includes the Dialer Outbound permission set for Sales Dialer, or the Salesforce Voice Contact Center Rep or Salesforce Voice Contact Center Admin permission sets for Service Cloud Voice.

#### See Also

- [Sales Programs and Partner Tracks with Enablement](https://help.salesforce.com/s/articleView?id=sales.enablement.htm&type=5&language=en_US)