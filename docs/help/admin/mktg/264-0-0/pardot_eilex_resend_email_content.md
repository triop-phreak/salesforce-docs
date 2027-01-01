---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 789c1c8f2a77c74d10546ed8ee854b451658096f384f23d347761c55bd9fa4fa
title: Reuse Email Content for List Emails
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_eilex_resend_email_content.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_eilex_resend_email_content.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 129b2dda1c5581ef42b5c2cf070abed0c310f0d1ff88765403c5a62d65f2fd71
description: Edit and reuse existing email content to create and send new emails. Resend email content to different recipients and segments as unique list email sends. You can also view related email sends for specific email content.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Reuse Email Content for List Emails

Edit and reuse existing email content to create and send new emails. Resend email content to different recipients and segments as unique list email sends. You can also view related email sends for specific email content.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>any Account Engagement Edition</span> with Salesforce <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d81603e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d81603e70 ">To send an email:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d81603e70 ">
              <p>Manage Email Content</p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;">Access Drag-and-Drop Content Builder</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the Email Content tab, select an email content record to resend or edit.
2. Edit the email information and content from the record, or click **Edit in Builder** to add components and customizations.
    
    Editing an existing email content record changes the content for that record. It doesn’t change previously sent emails or create a unique email content record.
3. Click **Send** from the record and define recipients, campaign association, and completion actions.
    
    Each email sent creates a new send record and relates it to the email content record.

You can view list emails sent from an email content record on the Related tab of the record.