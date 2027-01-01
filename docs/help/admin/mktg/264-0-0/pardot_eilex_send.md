---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 76de6bf4425dd9bbc95e3149d1d7c3f449db9da5ec19b2cc4c69b325de4364e8
title: Send Emails
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_eilex_send.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_eilex_send.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f99ba7431ac8af09602a9638bed20a890563b0f9cb20d5a7d4e6365dba5b2c7
description: After you design your email content, define a campaign, an audience, tracker domain, sender options, and completion actions.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Send Emails

After you design your email content, define a campaign, an audience, tracker domain, sender options, and completion actions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>any Account Engagement Edition</span> with Salesforce <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11283e67">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11283e67 ">To send an email:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11283e67 ">
            <p>Manage Email Content </p>
            <p>AND</p>
            <p><span>Account Engagement Administrator or Marketing
                role</span></p>
            <p>OR</p>
            <p style="margin-bottom:0;">A custom user role in <span>Account Engagement</span> that includes Send to List on Emails,
              View on Segmentation Lists, and View on Campaigns</p>
          </td>

        </tr>
      </tbody>
    </table>

You can send an email content record as many times as needed. Send it immediately or schedule it for later. Account Engagement Premium and Advanced users can also choose to send with Einstein Send Time Optimization.

1. Test your email thoroughly and verify that all text, images, and links appear and work as expected.
2. In the email content record’s action menu, click **Send**.
3. Enter the required values, such as campaign, recipient list, and sender information.
    
    ![Campaign, recipient list, sender name and email highlighted on the Send modal.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/pardot/images/pardot_eilex_send.png)
4. To configure completion actions, enable a trigger type and then, select the action.
    
    ![The Completion Actions form shows a toggle enabled to adjust a score when a prospect opens the email.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/pardot/images/pardot_eilex_send_completionactions.png)
5. Select **Send Now** or **Send Later**.
    
    If you select Send Later, enter a date and time for sending.
6. Click **Send**.

#### See Also

- [Preview and Test Emails](https://help.salesforce.com/s/articleView?id=mktg.pardot_eilex_preview_test.htm&release=264.0.0&type=5 "Before sending your email, preview it as a specific prospect, and then test send it to troubleshoot personalization issues. You can send a test email to a test list or to individual email addresses. Test emails don’t include merge field data.")
- [_Knowledge Article_: What you can and can't do with sent emails](https://help.salesforce.com/s/articleView?id=000382851&type=1&language=en_US)