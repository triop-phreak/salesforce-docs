---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bafa2e15f13a57e5044c65f4b736de83603cf59c387a0aab91a5a5be7a7363de
title: Activate an Email for Use in Marketing Automations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_eilex_activate_for_automation.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_eilex_activate_for_automation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 688a9d36a3fd06f1d4b3d662026783eaa442769d183e9362565b501bf6b22eb0
description: To use an Account Engagement email in Engagement Studio, automation rules, and completion actions, you must activate it for use in automation. To automate the most recent content, activate an email content record each time you make any changes.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Activate an Email for Use in Marketing Automations

To use an Account Engagement email in Engagement Studio, automation rules, and completion actions, you must activate it for use in automation. To automate the most recent content, activate an email content record each time you make any changes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>any Account Engagement Edition</span> with Salesforce <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d62869e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d62869e72 ">To activate an email for automation:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d62869e72 ">Activate Email for Automation</td>

          </tr>
        </tbody>
      </table>

1. Open the email content record that you want to use in an automation.
2. Click the action menu, and select **Activate for Automation**.
    
    ![The email content toolbar shows an expanded action menu with "Activate for Automation" selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/pardot/images/pardot_eilex_activate_email_toolbar.png)
3. Select a campaign to attribute your email sends to.
4. Select a tracker domain to use for vanity URLs and link rewriting.
5. Enter the sender and reply-to information to use each time the email is sent, and click **Done**.
6. If prompted, review where the email is being automated, and then click **Overwrite**.
    
    Each time you activate an email for automation, changes are made everywhere that the email is used. To make changes only in certain automations, clone the email and update the rules where needed.

After you activate an email for use in automation, it appears as an option for actions in Engagement Studio, completion actions on Account Engagement assets, and as automation rule criteria.