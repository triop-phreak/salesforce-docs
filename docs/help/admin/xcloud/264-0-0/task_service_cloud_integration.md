---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5f6f81b61d025ea146ed85ec6bf84a4552b1df2ebf6b83ab7914b9af1dae0ce9
title: Create a Case for a Loyalty Program Member
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/task_service_cloud_integration.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.task_service_cloud_integration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 52a37fd03b9dc8ed15752325c9bff9e39b511c8980272abfc853be265e12188b
description: Service representatives can create a case for a member when interacting with them from the member’s Loyalty Program Member record. The case is automatically associated with the member’s Contact record.
products:
  - Loyalty Management
release: "264"
---
# Create a Case for a Loyalty Program Member

Service representatives can create a case for a member when interacting with them from the member’s Loyalty Program Member record. The case is automatically associated with the member’s Contact record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Developer</strong>, and&nbsp;<strong>Unlimited</strong>&nbsp;Editions that have Loyalty Management enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d54055e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d54055e66 "> To associate a case with a loyalty program member:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d54055e66 ">Loyalty Management</td>

          </tr>
        </tbody>
      </table>

1. In the Loyalty Programs tab, select your loyalty program.
2. Select a loyalty program member.
3. On the loyalty program member’s profile page, click **Cases**, and then click **New**.
    
    If the Cases related list isn’t available on the Loyalty Program Member page layout, add it to the page layout from Setup.
4. The Contact Name and Account Name fields are prepopulated.
5. Enter the case details.
6. Save your changes.

After you create the case, the case is associated with the member’s Contact record and isn’t listed on the Case related list of the member’s Loyalty Program Member record. If you want to list the case on the member’s Loyalty Program Member record, associated the member and the case in a Loyalty Program Member Case record.

You can add a member to a case from the Loyalty Program Members related list on the Case record or create a Loyalty Program Member Case record.