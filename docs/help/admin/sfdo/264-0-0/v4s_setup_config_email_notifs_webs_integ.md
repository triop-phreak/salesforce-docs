---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 43962af53a82fd5b56370f762f9a38b50d6185a43b1500e67da7a74059efdd7d
title: Configure Email Notifications for Website Integration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/v4s_setup_config_email_notifs_webs_integ.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.v4s_setup_config_email_notifs_webs_integ.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ea1f9f7b738741b20b840d47a7f413f1b3d2f58402f8ecb69e5b8ddf61f7a98f
description: Set up default values for email senders and recipients, and review when to deactivate the Volunteer Signup - Contact workflow rule.
products:
  - Nonprofit
release: "264"
---
# Configure Email Notifications for Website Integration

Set up default values for email senders and recipients, and review when to deactivate the Volunteer Signup - Contact workflow rule.

- **[Configure the From Address for Thank You Emails](https://help.salesforce.com/s/articleView?id=sfdo.v4s_setup_config_email_notifs_webs_integ.htm&release=264.0.0&type=5)**  
    After you've specified the Organization-Wide Address, configure email alerts to use this address for thank you emails. Email alerts are the emails that workflow rules send.
- **[Configure the Recipients of Signup Notification Emails](https://help.salesforce.com/s/articleView?id=sfdo.v4s_setup_config_email_notifs_webs_integ.htm&release=264.0.0&type=5)**  
    When a volunteer signs up on your website, Volunteers for Salesforce associates the signup with a Contact or a Lead (depending on which signup form you're using and your Contact matching rules). The resulting email notification goes to the owner of the Contact or Lead. Organizations often prefer to have signup notifications sent to the volunteer coordinator instead. Make this change in Email Alerts.
- **[Deactivate the Workflow Rule for Volunteer Signup—Contact](https://help.salesforce.com/s/articleView?id=sfdo.v4s_setup_config_email_notifs_webs_integ.htm&release=264.0.0&type=5)**  
    If you're using the VolunteersSignupFS version of the Volunteer Signup page (recommended), skip this task. If you're not using VolunteersSignupFS, it's safe—and recommended—to deactivate the workflow rule called Volunteer Signup - Contact. Use the Volunteer Job Signup workflow rule instead, because it uses an email template that includes Job and Shift details. Volunteer Signup - Contact uses an email template that can't pull in those details, which means a less descriptive thank you for volunteers.

## Configure the From Address for Thank You Emails

After you've specified the Organization-Wide Address, configure email alerts to use this address for thank you emails. Email alerts are the emails that workflow rules send.

1. From Setup, enter Email Alerts in the Quick Find box, then select **Email Alerts**.
2. Look for the Volunteer-related email alerts.
3. Click **Edit** next to the first thank you email alert.
    
    ![List of Volunteers email alerts](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/volunteers_for_salesforce/images/email_alerts.png)
4. Set the From Email Address to the name and address that you added as the Organization-Wide Address.
5. **Save** your changes.
6. Repeat this configuration for the other thank you email alerts that you intend to use.

## Configure the Recipients of Signup Notification Emails

When a volunteer signs up on your website, Volunteers for Salesforce associates the signup with a Contact or a Lead (depending on which signup form you're using and your Contact matching rules). The resulting email notification goes to the owner of the Contact or Lead. Organizations often prefer to have signup notifications sent to the volunteer coordinator instead. Make this change in Email Alerts.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/images/icon_note.png)

Note If you haven't already created a user for your volunteer coordinator, do that first so that you can designate that user as the recipient.

1. From Setup, enter Email Alerts in the Quick Find box, then select **Email Alerts**.
2. Next to each of the Signup Notification Email Alerts, click **Edit**.
    
    ![Email Alerts with circles around the edit links for the signup notification email alerts](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/volunteers_for_salesforce/images/email_alerts_signup_notif.png)
3. Remove the default owner and add your volunteer coordinator to Selected Recipients.
4. **Save** your changes.

If you don't change the default recipient, the signup notification goes to the user who owns the existing Contact record, or it goes to the Volunteers Site Guest User if there's no existing Contact.

## Deactivate the Workflow Rule for Volunteer Signup—Contact

If you're using the VolunteersSignupFS version of the Volunteer Signup page (recommended), skip this task. If you're not using VolunteersSignupFS, it's safe—and recommended—to deactivate the workflow rule called Volunteer Signup - Contact. Use the Volunteer Job Signup workflow rule instead, because it uses an email template that includes Job and Shift details. Volunteer Signup - Contact uses an email template that can't pull in those details, which means a less descriptive thank you for volunteers.

If you leave both workflow rules active, volunteers are sent multiple thank you emails for the same signup.

1. From Setup, enter Workflow Rules in the Quick Find box, then select **Workflow Rules**.
2. Next to Volunteer Signup - Contact, click **Deactivate**.