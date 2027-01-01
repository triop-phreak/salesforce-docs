---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 687f6f4a57e92d6ff176f38a5854afc1db0269c3a0f92941fdbd323ea92ef375
title: Apply a Default Email Template Using the Send Email Quick Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/case_interaction_send_email_quick_action_default_email_template_lex.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.case_interaction_send_email_quick_action_default_email_template_lex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1e226d12d263bcb1e9cdb16eafcd84fb95fb47e82fab48de007c2a7fe0ac8a6f
description: Help support reps incorporate branding and ensure consistency when writing emails to customers in Lightning Experience and the Salesforce mobile app by using default email templates. Email templates help ensure that support reps include common information, such as greetings, announcements, disclaimers, and company contact information, in customer emails.
products:
  - Service Cloud
release: "264"
---
# Apply a Default Email Template Using the Send Email Quick Action

Help support reps incorporate branding and ensure consistency when writing emails to customers in Lightning Experience and the Salesforce mobile app by using default email templates. Email templates help ensure that support reps include common information, such as greetings, announcements, disclaimers, and company contact information, in customer emails.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d91797e58">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d91797e58 ">To create and modify the Send Email quick action:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d91797e58 ">Manage Cases AND Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d91797e58 ">To edit a page layout:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d91797e58 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

You must have Email-to-Case enabled to use the Send Email quick action on the Cases object.

Before creating a Send Email quick action that specifies a default email template, create an email template of the type Custom. Only Custom type templates are supported. Attachments specified on an email template aren’t supported. However, support reps can manually add attachments when they use the email quick action.

1. Create a Send Email quick action or modify an existing Send Email quick action.
    1. From Setup, enter “Case” in the Quick Find box, then select **Buttons, Links, and Actions**.
    2. Click **New Action**, or select the quick action that you want to change.
    3. In the Action Type picklist, select **Send Email**.
    4. In the Default Email Template field, click the lookup button and select a template.
        
        Only email templates of the type Custom are shown in the lookup menu.
    5. Optionally, select **Don’t Apply Template Subject** to ignore the email template subject.
        
        By default, the Send Email quick action applies the subject specified in the default email template. For example, if the template’s subject line is “Thanks for your email,” then that subject is applied when the support rep uses the email action to write an email. If **Don’t Apply Template Subject** is selected, then the subject defined in the email template isn’t applied to the email.
        
        In a reply, to use the default template but keep the customer's subject line, select reply and discard the draft. If **Don’t Apply Template Subject** is selected, the template's subject isn’t applied. For example, if a customer sends an email with the subject “Please help,” the support rep discards the draft reply to use the email template and keep the customer’s subject line.
    6. Specify a label for the action. You can use a standard label type, which supplies a default label, or you can select None in the Standard Label Type field, and specify your own label. When you add the action to the case page layout, this label is displayed in the actions bar.
    7. The Name field is automatically populated. This name is used in the API and managed packages. It must begin with a letter and use only alphanumeric characters and underscores, and it can’t end with an underscore or have two consecutive underscores. Unless you’re familiar with working with the API, we suggest not editing this field.
    8. In the Description field, describe what this quick action does. The description appears on the detail page for the action and in the list on the Buttons, Links, and Actions page. The description isn’t visible to your users. If you’re creating several actions on the same object, we recommend using a detailed description, such as “Send Email to Customer with Holiday Branding.”
    9. Click **Save**.
        
        The email layout page opens, where you can specify the fields shown in the email action.
2. Check that you have the appropriate email body field for your template.
    
    The HTML Body field is added to the Send Email quick action layout by default. If the Text Body format is needed, it’s available.
3. Click **Save**.

After you define the Send Email quick action, [add it to the case page layout](https://help.salesforce.com/s/articleView?id=service.case_interaction_add_actions_to_page_layout_lex.htm&release=264.0.0&type=5 "Make actions available to your service reps by adding them to the Salesforce Mobile and Lightning Experience Actions section in the case page layout.") so it’s available for service reps to use.

#### See Also

- [Add Quick Actions to the Case Page Layout for Lightning Experience](https://help.salesforce.com/s/articleView?id=service.case_interaction_add_actions_to_page_layout_lex.htm&release=264.0.0&type=5 "Make actions available to your service reps by adding them to the Salesforce Mobile and Lightning Experience Actions section in the case page layout.")
- [Fields Available on the Send Email Quick Action for Cases](https://help.salesforce.com/s/articleView?id=service.case_interaction_send_email_quick_action_fields.htm&release=264.0.0&type=5 "After you create an Email quick action for cases, you can customize the fields displayed for the action. Drag fields from the Email Message Fields palette to the email layout.")