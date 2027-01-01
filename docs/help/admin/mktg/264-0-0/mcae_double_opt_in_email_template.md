---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d828bc1652bd01196ffa2834bb04b22b1e32f781115493ecbf1f9c24824084a5
title: Add a Confirmation Link to an Email Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcae_double_opt_in_email_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcae_double_opt_in_email_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fe1e01909fb5c49945835613c93e62cb1d518a834be9ef5ff47a3e9f71260682
description: To confirm their opt-in, a subscriber clicks the confirmation link in an email you send after they submit your signup form. You can add the confirmation link to an existing Account Engagement email template, or create a template to use.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Add a Confirmation Link to an Email Template

To confirm their opt-in, a subscriber clicks the confirmation link in an email you send after they submit your signup form. You can add the confirmation link to an existing Account Engagement email template, or create a template to use.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d27921e59">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27921e59 ">To create or edit email templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27921e59 ">
              <span>Account Engagement Administrator or Marketing
                role</span>
            </td>

          </tr>
        </tbody>
      </table>

Before you complete this task, have these assets ready:

- An email template that you want to send to subscribers to confirm their subscription.
- The endpoint URL for the form handler [you created in the previous step](https://help.salesforce.com/s/articleView?id=mktg.mcae_double_opt_in_form_handler.htm&release=264.0.0&type=5 "To mark a prospect as confirmed opt-in, create a form handler with a completion action to update the confirmed opt-in custom prospect field. The endpoint URL for the form handler is the confirmation link you include in your email to new subscribers. After the prospect clicks the link, the completion action updates the custom prospect field to confirm their opt-in status.").

1. Open an email template for editing.
    1. In Account Engagement, select **Marketing** | **Emails** | **Templates**.
    2. In the Lightning app, select **Account Engagement Email** and then **Templates**.
    3. To use the enhanced email experience in the Lightning app, select **Email Content**.
2. Click the component that you want to edit.
3. Highlight the text you want to link, click the ![link icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/pardot/images/mcae_link_icon.png), and then paste the URL for your form handler.
4. Paste the URL for your form handler.
5. Copy the merge field string `?email={{Recipient.Email}}` and paste it on the end of the endpoint URL.
6. Click **OK**.
7. Save your work.
    1. In classic email for Account Engagement, click **Publish to Template**.
    2. In the enhanced email experience, click **Activate for Automations**.

Next, add a completion action to your signup form that sends the confirmation email when someone submits your signup form.