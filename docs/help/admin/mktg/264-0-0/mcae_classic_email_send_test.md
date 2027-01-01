---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 91ddbba520ba182516410abf7c8852edffc653dd7be9087c93187493a2dd76ce
title: Send Test Emails
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcae_classic_email_send_test.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcae_classic_email_send_test.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7a0fd0105b376e622eda9de4bcdc15487c4be3418971febacedde40755dd70c7
description: You can send emails to test lists or directly to individual email addresses. The test email contains an unsubscribe link to verify that it works. When you click the link, you see the same confirmation that a prospect would see, but nothing changes in Account Engagement. Completion actions also don’t execute.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Send Test Emails

You can send emails to test lists or directly to individual email addresses. The test email contains an unsubscribe link to verify that it works. When you click the link, you see the same confirmation that a prospect would see, but nothing changes in Account Engagement. Completion actions also don’t execute.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d35668e59">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35668e59 ">To create and send to email test lists:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35668e59 ">
              <span>Account Engagement Administrator or Marketing
                role</span>
            </td>

          </tr>
        </tbody>
      </table>

If you’re sending to a test list, create the list first.

1. Click **Account Engagement Email**, and then click **Drafts** or **Templates**.
2. For the draft email or template you want to test, open the Testing tab.
    - For list email and email template drafts, click the ![gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/pardot/images/pardot_settings_icon.png) and select **Testing**.
    - For published email templates, click the ![gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/pardot/images/pardot_settings_icon.png) and select **Edit**. Then, click the **Testing** tab.
3. From the Testing tab, add the recipients.
    - To send to a test list, click the **Test Lists** dropdown and select a list.
    - To send to an individual email, enter the email address in the Individual Emails section.
4. Depending on your recipient selections, click **Send to test lists** or **Send to Individual Emails**.

Email opens and clicks are tracked for emails sent to test lists. However, they’re not tracked for test emails sent directly to individual email addresses.