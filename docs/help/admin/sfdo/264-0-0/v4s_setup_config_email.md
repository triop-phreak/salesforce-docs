---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0209844d41bd52abf2a037b573642994c0152c5e39d04db27765a74b6a673450
title: Configure Email Notifications and Email Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/v4s_setup_config_email.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.v4s_setup_config_email.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 494ae3c9a8088edee53e632f332d35d37eca207bccf0ea276ced09e5e899f32b
description: Automatically send reminder, notification, and thank you emails to volunteers, using email templates together with workflow rules, which define rules like "send a reminder email to everyone signed up for a shift four days before the shift."
products:
  - Nonprofit
release: "264"
---
# Configure Email Notifications and Email Templates

Automatically send reminder, notification, and thank you emails to volunteers, using email templates together with workflow rules, which define rules like "send a reminder email to everyone signed up for a shift four days before the shift."

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/images/icon_note.png)

Note Salesforce limits the number of emails your organization can send per day. If your email volume approaches more than 1,000 per day, consider using a separate email automation service that integrates with Salesforce.

- **[Review the Out-of-the-Box Email Templates](https://help.salesforce.com/s/articleView?id=sfdo.v4s_setup_config_email.htm&release=264.0.0&type=5)**  
    Decide which email templates to keep active and which ones to turn off. You can customize any out-of-the-box template or create your own.
- **[Configure Email Templates for Brand Consistency](https://help.salesforce.com/s/articleView?id=sfdo.v4s_setup_config_email.htm&release=264.0.0&type=5)**  
    Configure email templates so that they deliver a consistent, professional look and feel to your volunteers' inboxes. Check things like subject lines, letterhead, merge fields, and overall formatting. Each template comes in both an HTML format and a plain text format; remember to edit both versions.
- **[Clone and Configure the Reminder Email Workflow Rule](https://help.salesforce.com/s/articleView?id=sfdo.v4s_setup_config_email.htm&release=264.0.0&type=5)**  
    Having Volunteers for Salesforce automatically email volunteers about upcoming shifts is a huge time-saving feature. A workflow rule controls how far in advance to send reminder emails. Clone the sample workflow rule provided in Volunteers for Salesforce and either use it as is or adjust the lead time as needed.
- **[Clone and Configure the Volunteer Job Signup Workflow Rule](https://help.salesforce.com/s/articleView?id=sfdo.v4s_setup_config_email.htm&release=264.0.0&type=5)**  
    The Volunteer Job Signup Workflow Rule automatically sends an email to a person when they sign up for a job or shift using your website.
- **[Create an Organization-Wide From Address](https://help.salesforce.com/s/articleView?id=sfdo.v4s_setup_config_email.htm&release=264.0.0&type=5)**  
    Control how Volunteers for Salesforce displays the "from" name and email address of the sender of automated volunteer emails. Your organization may want to show a generic name, such as Volunteer Coordinator, or you may want to include your coordinator's real name and job title. The email address can be for a specific person or for an inbox that multiple staff monitor and respond to.
- **[Deactivate Website-Specific Workflow Rules](https://help.salesforce.com/s/articleView?id=sfdo.v4s_setup_config_email.htm&release=264.0.0&type=5)**  
    If you don't intend to integrate Volunteers for Salesforce with your website, deactivate the Volunteer Job Signup, Volunteer Signup - Contact, and Volunteer Signup - Lead workflow rules.

## Review the Out-of-the-Box Email Templates

Decide which email templates to keep active and which ones to turn off. You can customize any out-of-the-box template or create your own.

From Setup, enter Email Templates in the Quick Find box, select **Email Templates**, then look in the Volunteers Email Templates folder.

  
| Template | Description | Used for Website Integration |
| --- | --- | --- |
| Volunteer Hours Reminder Email | Used with the time-based workflow rule, reminds all volunteers about their upcoming shift. Compared with Volunteer Shift Reminder, this is a more versatile template that can include Volunteer Hours, Job, and Contact information. |   |
| Volunteer Job Reminder | Reminds all volunteers about their upcoming job (for jobs without shifts). |   |
| Volunteer Job Reminder (using letterhead) | Using the letterhead format, reminds all volunteers about their upcoming job (for jobs without shifts). |   |
| Volunteer Job Signup Notification | Notifies the volunteer coordinator about a new volunteer signup for a specific job or shift on a Sites page. | ![Checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/volunteers_for_salesforce/images/checkmark_16x16.png) |
| Volunteer Job Signup Thank You | Thanks an individual volunteer who has signed up for a specific job or shift on a Sites page. | ![Checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/volunteers_for_salesforce/images/checkmark_16x16.png) |
| Volunteer Shift Reminder | Used with the time-based workflow rule, reminds all volunteers about their upcoming shift. Compared with Volunteer Hours Reminder Email, this is a more limited template that can include Shift information only. |   |
| Volunteer Shift Reminder (using letterhead) | Using the letterhead format, reminds all volunteers about their upcoming shift. |   |
| Volunteer Signup Notification | Notifies the volunteer coordinator about a new volunteer signup on the general Volunteer Signup Sites page. | ![Checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/volunteers_for_salesforce/images/checkmark_16x16.png) |
| Volunteer Signup Thank You | Acknowledges the volunteer for signing up on the general Volunteer Signup Sites page. | ![Checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/volunteers_for_salesforce/images/checkmark_16x16.png) |
| Volunteers Personal Site Contact Lookup | Provides the URL for accessing a volunteer's Personal Site page. | ![Checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/volunteers_for_salesforce/images/checkmark_16x16.png) |

## Configure Email Templates for Brand Consistency

Configure email templates so that they deliver a consistent, professional look and feel to your volunteers' inboxes. Check things like subject lines, letterhead, merge fields, and overall formatting. Each template comes in both an HTML format and a plain text format; remember to edit both versions.

For more information about editing the letterheads for your HTML email templates, see [Using Letterheads](https://help.salesforce.com/articleview?id=admin_brandtemplates.htm) in the Salesforce Help.

1. From Setup, enter Email Templates in the Quick Find box, then select **Email Templates**.
2. Select the **Volunteers Email Templates** folder.
3. Click the name of an email template to preview the email contents.
    
    For example, here's an HTML preview of the Volunteer Job Reminder email.
    
    ![HTML preview of the Volunteer Job Reminder email](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/volunteers_for_salesforce/images/job_reminder_email_html_preview.png)
4. Click either **Edit HTML Version** or **Edit Text Version**. Be sure to make your edits to both the HTML and text versions.
5. Remember to **Save** your changes.

If you change a template or create a new one, remember to refresh the Mass Email Volunteers page (available from the Volunteer Job page) so that it shows the latest templates.

## Clone and Configure the Reminder Email Workflow Rule

Having Volunteers for Salesforce automatically email volunteers about upcoming shifts is a huge time-saving feature. A workflow rule controls how far in advance to send reminder emails. Clone the sample workflow rule provided in Volunteers for Salesforce and either use it as is or adjust the lead time as needed.

1. From Setup, enter Workflow Rules in the Quick Find box, then select **Workflow Rules**.
2. Click **Volunteers Hours Reminder Email**.
3. Click **Clone**. You're making a copy of this sample workflow rule because you can't directly edit this part of the V4S package. The existing rule should be (and should remain) inactive.
4. Edit the Rule Name to give it a unique name. For example, My Volunteering Reminder Email.
5. Edit the Description to delete the placeholder text, Template to Clone.
6. Click **Save & Next**.
7. In the Time-Dependent Workflow Actions section, click **Add Time Trigger**.
    
    ![Time trigger settings for the reminder email workflow rule](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/volunteers_for_salesforce/images/reminder_email_workflow_rule_time_trigger.png)
8. Decide how far in advance of the volunteer shift you want the reminder email sent, in days or hours. For example, 3 Days. Enter those values and select **Volunteer Hours: Planned Start Date & Time**.
9. **Save** your changes.
10. Back in the Time-Dependent Workflow Actions section, click **Add Workflow Action**, then click **Select Existing Action**.
    
    ![Select Existing Action in Add Workflow Action menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/volunteers_for_salesforce/images/add_workflow_action_select_existing_action.png)
11. For Choose Action Type, select **Email Alert**.
12. Add **Email Alert: Volunteer Shift Reminder Email Alert** to Selected Actions.
13. **Save** your changes.
14. Click **Done**.
15. Back on your workflow rule's detail page, click **Activate**.
16. If you get a message that the Default Workflow User must be set first:
    1. Click **OK** to continue to the Workflow & Approval Settings page.
    2. Choose a Default Workflow User, typically yourself or another Salesforce admin user.
    3. **Save** your changes.
17. Back on your workflow rule's detail page, verify that it's now Active.
    
    ![Your workflow rule confirmed active](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/volunteers_for_salesforce/images/reminder_email_workflow_rule_confirmed_active.png)

## Clone and Configure the Volunteer Job Signup Workflow Rule

The Volunteer Job Signup Workflow Rule automatically sends an email to a person when they sign up for a job or shift using your website.

This workflow rule triggers V4S to send the email only when the Volunteer Status is set to Web Signup—the default status assigned to Contacts who sign up through the website. But, what if you want to use a different status? Or more than one status? You can easily change what triggers this email by cloning the workflow rule and changing the rule criteria.

1. From Setup, enter Workflow Rules in the Quick Find box, then select **Workflow Rules**.
2. Click **Volunteer Job Signup**.
3. Click **Clone**.
    
    You’re making a copy of this sample workflow rule because you can’t directly edit this part of the V4S package.
4. Edit the Rule Name to give it a unique name. For example, My Volunteer Job Signup Thank You Email.
5. Edit the Description to make it unique to this workflow rule.
6. In the Rule Criteria section, change the criteria to include the Status (or Statuses) you want to trigger the Thank You sign up email.
    
    For example, if you want the email to be sent any time a Contact’s Volunteer Status changes to Confirmed, you would enter Volunteer Hours: Status equals Confirmed.
    
    ![Setting the Rule Criteria for the Volunteer Job Signup workflow rule](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/volunteers_for_salesforce/images/thank_you_email_workflow_rule.png)
7. Click **Save & Next**.
    
    Now you’ll create the email alerts.
8. From the **Add Workflow Action** drop-down, select New Email Alert.
9. Enter a unique description for the template. For our example, we might enter Volunteer Confirmed Thank You Email Alert.
    
    The **Unique Name** field will automatically populate based on the description you enter.
10. Select the Volunteer Job Signup Thank You template or a custom one you created.
11. From the **Recipient Type** drop-down, select Related Contact, then move Related Contact: Contact from the Available list to the Selected Recipients list.
    
    ![Defining the Workflow Rule email alert as described in the previous steps.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/volunteers_for_salesforce/images/thank_you_email_workflow_email_alert.png)
12. Click **Save & New**.
13. If you also want to send an email notification to the person responsible for managing volunteers in your org, set up another email alert as follows.
    1. Enter a unique description, such as Volunteer Confirmed Notification Email Alert.
    2. Select the Volunteer Job Signup Notification email template or a custom one that you created.
    3. Select a recipient. To use the same functionality as the original workflow that you cloned, select Owner as the **Recipient Type**, then move Contact Owner from the Available list to the Selected Recipients list.
14. Click **Save**, then click **Done**.
15. Back on the Workflow Rule Detail, click **Activate**.
    
    ![The Workflow Rule created using the steps in this document, with the Activate button highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/volunteers_for_salesforce/images/thank_you_email_workflow_activate.png)

Now, when a Contact’s Volunteer Hours: Status changes to Confirmed, Volunteers for Salesforce sends a Thank You email to the Contact and sends a notification email to the Contact Owner.

## Create an Organization-Wide From Address

Control how Volunteers for Salesforce displays the "from" name and email address of the sender of automated volunteer emails. Your organization may want to show a generic name, such as Volunteer Coordinator, or you may want to include your coordinator's real name and job title. The email address can be for a specific person or for an inbox that multiple staff monitor and respond to.

If you don't specify an Organization-Wide Address, because of how workflow rules are set up behind the scenes, automated emails can inadvertently show a sender name or email address that you don't want to expose publicly.

1. From Setup, enter Organization-Wide Addresses in the Quick Find box, then select **Organization-Wide Addresses**.
2. Click **Add**.
3. Give the address a Display Name (such as Volunteer Coordinator) and a valid email address.
4. Select **Allow All Profiles to Use this From Address**.
5. **Save** your changes.
    
    Salesforce sends a validation email to the specified address.
6. Click the validation link in the email to enable the address as the organization-wide From address.

## Deactivate Website-Specific Workflow Rules

If you don't intend to integrate Volunteers for Salesforce with your website, deactivate the Volunteer Job Signup, Volunteer Signup - Contact, and Volunteer Signup - Lead workflow rules.

1. From Setup, enter Workflow Rules in the Quick Find box, then select **Workflow Rules**.
2. Next to Volunteer Job Signup, click **Deactivate**.
3. Repeat these steps for the Volunteer Signup - Contact and Volunteer Signup - Lead workflow rules.