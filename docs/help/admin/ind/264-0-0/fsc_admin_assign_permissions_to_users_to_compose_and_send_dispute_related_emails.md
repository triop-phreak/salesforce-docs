---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 15548fee06ae121bc59844fcd3d8ad8664650b47f1275e8234281427e0a0dc55
title: Authorize Users to Compose and Send Dispute-Related Emails
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_assign_permissions_to_users_to_compose_and_send_dispute_related_emails.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_assign_permissions_to_users_to_compose_and_send_dispute_related_emails.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 268bafb55336aed2ca1dfd01ee4a1f7179023c53557cf116b96317e8b8c365b9
description: To access and run the prebuilt email prompt templates in the email composer, assign the appropriate permission sets to your users.
products:
  - Financial Services
release: "264"
---
# Authorize Users to Compose and Send Dispute-Related Emails

To access and run the prebuilt email prompt templates in the email composer, assign the appropriate permission sets to your users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Unlimited</strong> Edition where <span>Financial Services Cloud</span> is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d152646e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d152646e66 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d152646e66 ">
              <p>Assign Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

Users need these permissions sets:

- To access the prompt templates in Prompt Builder: Prompt Template User
- To access the prebuilt email prompt templates of type Financial Services Email: Transaction Dispute Management AI and Financial Services Cloud Extension

1. From Setup, in the Quick Find box, enter permission sets, and then select **Permissions Sets**.
2. From the Permission Sets list view, click **Prompt Template User**.
3. From the Prompt Template User detail page, click **Manage Assignments**.
4. Click **Add Assignments**.
5. Select the checkboxes next to the users that you want to assign the permission set to, and click **Assign**.
6. Similarly, assign the **Transaction Dispute Management AI** and **Financial Services Cloud Extension** permission sets to the users who need access to run the prebuilt email prompt templates.