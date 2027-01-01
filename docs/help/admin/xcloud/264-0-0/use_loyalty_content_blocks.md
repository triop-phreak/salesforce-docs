---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 54878e8a48ef14a4a80e35a81bd85d285365e32e54ee9f86af7d92ca098b5d47
title: Use Loyalty Management Content Blocks to Create Emails and Email Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/use_loyalty_content_blocks.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.use_loyalty_content_blocks.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8d1865d2fd6cbf4f3a94b43e255265f45b4d7f5dfa367ffc18fc2dfb05912c95
description: Create emails and email templates that provide members personalized information about their activities.
products:
  - Loyalty Management
release: "264"
---
# Use Loyalty Management Content Blocks to Create Emails and Email Templates

Create emails and email templates that provide members personalized information about their activities.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong> Editions that have Loyalty Management and Marketing Cloud enabled.</td></tr></tbody></table>

Before you use the content blocks to create emails, ensure that you’ve created the required data extensions.

To preview and test email templates created using content blocks, create these sendable custom data extensions:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75739e72">Content Block</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75739e75">Required Data Extensions Fields</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Content Block" class="slds-cell-wrap" style="vertical-align:top;" headers="d75739e72 ">Campaign Promotion and Tier Upgrade</td>

            <td data-label="Required Data Extensions Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d75739e75 ">
              <ul>
                <li>ContactId (Text data type)</li>

                <li>Email (Email data type)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Content Block" class="slds-cell-wrap" style="vertical-align:top;" headers="d75739e72 ">Loyalty Accrual Transactions and Loyalty Redemption Transactions</td>

            <td data-label="Required Data Extensions Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d75739e75 ">
              <ul>
                <li>TransactionJournalId (Text data type)</li>

                <li>Email (Email data type)</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_important.png)

Important When previewing an email template, ensure that merge fields resolve the information provided by sendable data extensions. When trying to preview Contact object fields, specify the Contact ID that’s mentioned in the sendable data extension and not the Contact ID mentioned in Salesforce Platform. When previewing a person account record, specify the associated Contact ID that’s mentioned in the sendable data extension.

Complete these steps to create an email template using one of the Loyalty Management content blocks:

1. From Content Builder, click **Create**.
2. Click **Email Template** | **From Existing Template**.
3. Select an email template, and then click **Next**.
4. From the Custom section of the Blocks tab, drag a Loyalty Management content block onto the content area of the editor.
5. If you dragged the Loyalty Campaign Promotion or the Loyalty Tier Upgrade content block, select these fields:
    - Loyalty Campaign Promotion: Campaign and Promotion
    - Loyalty Tier Upgrade: Loyalty program, Tier group, and Tier
6. Click **Next**.
7. Select one of these content types:
    - **Rich Text**: Allows you to add the text content for your email. For example, you can add Loyalty Management field content as merge fields, added by the data extensions that you created.
    - **Button**: Allows you to add buttons to your email.
8. Add text to your email.
9. After you create your email, click **Done Editing**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_note.png)
    
    Note You can save an email as a template. Click **Save as** on the top right of the pane, and then click **Save as Template**.
10. Save your changes.
11. Define your email template, and then save your changes.

Preview, test, and then save your email by using [Journey Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_journey_builder.htm&type=5&language=en_US), [Automation Studio](https://help.salesforce.com/s/articleView?id=mktg.mc_as_automation_studio.htm&type=5&language=en_US), or [Email Studio](https://help.salesforce.com/s/articleView?id=mktg.mc_es_send_flow.htm&type=5&language=en_US).