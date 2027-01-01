---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: abb6174f35c05813b7be0018fd5ca497a7c5ecde2d2b7deb6bc1ad7f8aac938a
title: Connect User Email Accounts to Einstein Activity Capture
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sales_agent_sdr_setup_connect_user_email_to_eac.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sales_agent_sdr_setup_connect_user_email_to_eac.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f41571ed3b360cc491f84e72b7583c0744d4cfa0920636e90db1df6c0e63a5a0
description: Users can see the agent’s emails on the Activity Timeline of lead, contact, and person account records. To let sales users view, edit, reschedule, or cancel Engagement agent emails on the Activity Timeline of prospect records, be sure each user has connected their email account in their user profile. Connecting the user email account to EAC lets agent emails include meeting booking links for prospect owners. You make changes to agent emails in the Email Composer.
products:
  - Sales Cloud
  - Agentforce
release: "264"
---
# Connect User Email Accounts to Einstein Activity Capture

Users can see the agent’s emails on the Activity Timeline of lead, contact, and person account records. To let sales users view, edit, reschedule, or cancel Engagement agent emails on the Activity Timeline of prospect records, be sure each user has connected their email account in their user profile. Connecting the user email account to EAC lets agent emails include meeting booking links for prospect owners. You make changes to agent emails in the Email Composer.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> editions with Sales and Agentforce for Sales.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d22799e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22799e63 ">To connect an account with Einstein Activity Capture:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22799e63 ">
              <p>Sales Engagement User</p>
              <p>OR</p>
              <p>Sales Engagement Cadence
                Creator</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Use Inbox AND Use Einstein Activity Capture (Inbox with
                Einstein Activity Capture)</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_agents-264-0-0-production-enus/1b427b8d-12f8-44b5-b3b1-3ffac869197d/images/icon_note.png)

Note The Agentforce Lead Nurturing name has changed to Agentforce Engagement. The new name better describes the work the agent does to nurture existing prospects and differentiates it from the Agentforce Lead Generation agent template.

Users who want to work with the Engagement agent must connect their email account in the Connected Accounts section of their user profile.

1. Click your user profile, then click **Settings**.
2. Follow the instructions in [Connect Your Email and Calendar to Salesforce with Einstein Activity Capture or Inbox](https://help.salesforce.com/s/articleView?id=sales.aac_connect_additional_accounts.htm&type=5&language=en_US).

Be sure to connect your individual company email account and not the email account used by the Engagement agent. Connecting the Engagement agent email account in your user profile will cause an error.

Once your user email account is connected, you can see Engagement agent activity in the Activity Timeline of prospects you have access to.