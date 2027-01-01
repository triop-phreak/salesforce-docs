---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 039dc54fe9e7ff192948043efded192eb3dd140885d180c85ae9d7bc8dced58b
title: Automatically Send Prospects an Email When They Submit Your Signup Form
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcae_double_opt_in_signup_form.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcae_double_opt_in_signup_form.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: abbeee9b6867735bc6de7eeec29fce0d9dae38fab0c045d85751eb363ebdcb1e
description: When someone submits your signup form, they receive the email template you created with a link to confirm their subscription. Add a completion action to the Account Engagement form or form handler that you use as your email signup form.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Automatically Send Prospects an Email When They Submit Your Signup Form

When someone submits your signup form, they receive the email template you created with a link to confirm their subscription. Add a completion action to the Account Engagement form or form handler that you use as your email signup form.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11603e59">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11603e59 ">To create or edit forms and form handlers:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11603e59 ">
              <span>Account Engagement Administrator or Marketing
                role</span>
            </td>

          </tr>
        </tbody>
      </table>

1. Edit the form or form handler that you use as your signup form.
2. Click **Completion Actions**.
3. Fill in the Thank You Content that your prospects see when they submit your form and tell them to check their email to confirm their subscription.
    
    If you’re using a form handler, make sure the form includes a thank you page or message telling subscribers to check their email.
4. Under Completion Actions, click the **Action** dropdown menu and select **Send auto responder email**.
    
    To limit confirmation to certain prospects, use a conditional completion action.
5. Start typing the name of your confirmation email template, and then select it.
6. Save your work.

Next, create two dynamic lists based on the confirmed opt-in prospect field you created: a list for prospects who haven’t yet confirmed their subscription and another for prospects who have.