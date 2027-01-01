---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eebcb5bf4f15dae77bb177f2d892fa5a477f4fab34e954b8e1f8d81071b1d144
title: Create a Send Email Quick Action for Cases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/case_interaction_send_email_quick_action_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.case_interaction_send_email_quick_action_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ba434fa31134b61341b634623717e744d685a2d254a5b88260fea0292c142d0c
description: Create a Send Email quick action to let support reps send emails from the case feed in Lightning Experience and the Salesforce mobile app.
products:
  - Service Cloud
release: "264"
---
# Create a Send Email Quick Action for Cases

Create a Send Email quick action to let support reps send emails from the case feed in Lightning Experience and the Salesforce mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d167818e58">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d167818e58 ">To create and modify the Send Email quick action:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d167818e58 ">Manage Cases AND Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d167818e58 ">To edit a page layout:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d167818e58 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

You must have Email-to-Case enabled to use the Send Email quick action on the Cases object.

The Send Email quick action is created by default when you enable Email-to-Case on new orgs. If your org was created before Spring ’17, or if you enabled Email-to-Case before Spring ’17, create a Send Email quick action.

1. Create the Send Email quick action.
    1. From Setup, click the **Object Manager** tab. Select **Cases**, and open the **Buttons, Links, and Actions** setup page.
    2. Click **New Action**.
    3. For Action Type, select **Send Email**.
    4. For Standard Label Type field, select a label for this action. When you add the action to the case page layout, this label is displayed in the actions bar.
    5. The Name field is auto-filled. This name is used in the API and managed packages. It must begin with a letter and use only alphanumeric characters and underscores, and it can’t end with an underscore or have two consecutive underscores. Unless you’re familiar with working with the API, we suggest not editing this field.
    6. In the Description field, describe what this quick action does. The description appears on the detail page for the action and in the list on the Buttons, Links, and Actions page. The description isn’t visible to your users. If you’re creating several actions on the same object, we recommend using a detailed description.
        
        ![Send Email action information setup page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/case_interaction/case_interaction_send_email_quick_action_setup.png)
    7. Click **Save**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)
        
        Note The email layout page opens, where you can specify the fields shown in the email action.
2. Arrange the email fields in the order that you want. When a support rep selects the quick action, the email fields are displayed in this order.
    1. From the Email Message Fields menu, drag fields into the email layout. To remove fields, drag them from the email layout to the Email Message Fields section.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)
        
        Note The To Address, From picklist, Subject, and HTML Body fields are added by default.
        
        ![Add fields to the email layout](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/case_interaction/case_interaction_send_email_message_layout.png)
    2. To make a field read-only or required, hover over the field and then click ![Wrench icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/case_interaction/case_interaction_send_email_message_layout_wrench_icon.png) and specify the field properties.
        
        ![Field properties menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/case_interaction/case_interaction_send_email_message_layout_properties.png)
    3. To save the field properties, click **OK**.
    4. Click **Save**.
3. To ensure that emails are associated with Salesforce records, create predefined field values for the To Recipients, CC Recipients, and BCC Recipients fields.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_important.png)
    
    Important In new orgs, when you enable Email-to-Case, we automatically configure the To Recipients predefined field value for you, so you can skip this step.
    
    However, if your org was created before Winter ’18, or if you enabled Email-to-Case before Winter ’18, complete the following steps to create predefined field values. We recommend that you define a value for the To Recipients field.
    
    The case email action provides a predefined field value (the case contact’s email address) for the To field. Emails aren’t associated with the Salesforce case contact record because this predefined field type is Text (a plain email address with no link to the case contact). To change the default experience and associate emails with Salesforce records, you must create predefined field values.
    
    The predefined field values for the To Recipients, CC Recipients, and BCC Recipients fields are filled only for the initial email. The fields aren’t pre-filled for reply emails or forwarded emails.
    
    1. In the Predefined Field Values section, click **New**.
    2. For Field Name, select one of these fields.
        - To Recipients
        - CC Recipients
        - BCC Recipients
    3. Use the formula editor to associate your selected field with a Salesforce record using the JUNCTIONIDLIST function.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)
        
        Note For values with only one ID, you don’t have to use the JUNCTIONIDLIST function. For example:
        
        - To associate the To Recipients field with the case’s contact record, enter:
            
            JUNCTIONIDLIST(Case.ContactId) OR Case.ContactId
        - To associate the BCC Recipients field with the case’s owner and the owner’s manager, enter:
            
            JUNCTIONIDLIST(Case.OwnerId, Case.Owner:User.ManagerId)
    
    1. Click **Save**.

After you define the quick action, [add it to the case page layout](https://help.salesforce.com/s/articleView?id=service.case_interaction_add_actions_to_page_layout_lex.htm&release=264.0.0&type=5 "Make actions available to your service reps by adding them to the Salesforce Mobile and Lightning Experience Actions section in the case page layout.") so it’s available for service reps to use.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note Send Email quick actions are not available on cases in Experience Builder sites.

To automatically save emails your service reps are working on, enable email drafts.

- **[Apply a Default Email Template Using the Send Email Quick Action](https://help.salesforce.com/s/articleView?id=service.case_interaction_send_email_quick_action_default_email_template_lex.htm&release=264.0.0&type=5)**  
    Help support reps incorporate branding and ensure consistency when writing emails to customers in Lightning Experience and the Salesforce mobile app by using default email templates. Email templates help ensure that support reps include common information, such as greetings, announcements, disclaimers, and company contact information, in customer emails.
- **[Fields Available on the Send Email Quick Action for Cases](https://help.salesforce.com/s/articleView?id=service.case_interaction_send_email_quick_action_fields.htm&release=264.0.0&type=5)**  
    After you create an Email quick action for cases, you can customize the fields displayed for the action. Drag fields from the Email Message Fields palette to the email layout.
- **[Send Email Action Considerations for Cases](https://help.salesforce.com/s/articleView?id=service.case_interaction_send_email_quick_action_considerations.htm&release=264.0.0&type=5)**  
    Before working with the Send Email action for cases, be aware of these limitations.
- **[Understand How Default Values for Case Emails Work](https://help.salesforce.com/s/articleView?id=service.case_interaction_send_email_default_field_values_matrix.htm&release=264.0.0&type=5)**  
    There are lots of ways to control the default values your support reps see when responding to customer cases using email. Depending on your business needs, you can set up different types of default field values using various methods.

#### See Also

- [Add Functionality to the Case Feed in Salesforce Classic](https://help.salesforce.com/s/articleView?id=service.case_interaction_customize_functionality.htm&release=264.0.0&type=5 "Customize the case feed in Salesforce Classic to meet the needs of your support reps. You can give them access to productivity tools, like quick text, and even enable email drafts and approval processes.")