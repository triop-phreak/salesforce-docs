---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d321d0d971220c455f1cc1e9af2731a9ca773dbcddd48119de058da57e777c4e
title: Update Prospect Opt-In Status with a Form Handler
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcae_double_opt_in_form_handler.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcae_double_opt_in_form_handler.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 04451af42e4425748ac3ad02ba33f2156678b14a5958fac63c25c2b6bbefb77e
description: To mark a prospect as confirmed opt-in, create a form handler with a completion action to update the confirmed opt-in custom prospect field. The endpoint URL for the form handler is the confirmation link you include in your email to new subscribers. After the prospect clicks the link, the completion action updates the custom prospect field to confirm their opt-in status.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Update Prospect Opt-In Status with a Form Handler

To mark a prospect as confirmed opt-in, create a form handler with a completion action to update the confirmed opt-in custom prospect field. The endpoint URL for the form handler is the confirmation link you include in your email to new subscribers. After the prospect clicks the link, the completion action updates the custom prospect field to confirm their opt-in status.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d63168e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d63168e56 ">To create a form handler:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d63168e56 ">
              <span>Account Engagement Administrator or Marketing
                role</span>
            </td>

          </tr>
        </tbody>
      </table>

To complete this task, you need the URL for your confirmation page. You can [create a landing page](https://help.salesforce.com/s/articleView?id=mktg.pardot_landing_pages_parent.htm&language=en_US) or use a page on your company website.

1. Open the Form Handlers page.
    - In Account Engagement, select **Marketing** | **Forms** | **Form Handlers**.
    - In the Lightning app, select **Content** and then select **Form Handlers**.
2. Click **\+ Add Form Handler**.
3. Name the form handler **Confirmed Opt-In**.
4. Select a folder and campaign for the form handler.
5. Select a custom tracker domain.
    
    Don’t use the default domain go.pardot.com.
6. For Success Location, select **Specific URL** and enter the URL for your confirmation page.
7. For Error Location, enter the URL for your company website.
8. Under Completion Actions, click the **Action** dropdown and select **Set prospect custom field**.
9. Select the confirmed opt-in custom field that you created, and then select the field value.
10. Leave the remaining defaults fields as they are.
11. Click **Create form handler**.
12. From the form handler summary, copy the Endpoint URL for your form handler.

Next, create the email someone receives when they opt in asking them to confirm their subscription.