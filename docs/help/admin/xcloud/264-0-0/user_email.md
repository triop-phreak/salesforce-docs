---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4abc72783028cf6a9b09be76b95edaf3e8ff4d3a84bd45a0bde3450c1743134a
title: Edit Your Email Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/user_email.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.user_email.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8cf4e352dcfc24662155a5a0e41a4034d1955b9e5d0cac6097a4baf75611a182
description: Specify your preferred address and name for emails sent from Salesforce, add a professional signature, and select your email composer. You can also opt to copy yourself on emails sent from Salesforce and subscribe to email alerts.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Edit Your Email Settings

Specify your preferred address and name for emails sent from Salesforce, add a professional signature, and select your email composer. You can also opt to copy yourself on emails sent from Salesforce and subscribe to email alerts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions except <strong>Database.com</strong></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d13040e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13040e60 ">To select an email composer:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13040e60 ">Send Email</td>

          </tr>
        </tbody>
      </table>

1. From your personal settings, in the Quick Find box, enter My Email Settings, then select **My Email Settings**.
2. For Email Name, enter the name to use as the sender in outgoing emails.
3. For Email Address, enter the email address to use as the return email address on emails that you send from Salesforce.
    
    Unless your company verifies user email addresses based on the email domain, an update to your return email address requires verification. When you change your return email address, Salesforce sends a confirmation message to the new address. For the new return email address to take effect, click the link in the message. Your new return email address appears on the My Email Settings page only after you verify the change through the link in the confirmation email and refresh the page.
    
    If a Salesforce admin or an integration manages user email addresses, only users with the Manage Users or Modify All Data permission can update their return email address. Contact your Salesforce admin to update that field.
4. To send a blind carbon copy (BCC) version of every email you send from Salesforce to your email address, select **Yes** for Automatic Bcc. Otherwise, select **No**.
5. For Email Signature, enter up to 1,333 characters to append to every email you send from Salesforce.
    
    The signature field can include HTML links. Add the `<a>` tag with an `href` attribute that starts with https://. For example, `<a href="https://www.example.com">My Company</a>`
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_note.png)
    
    Note Signatures aren’t added to emails that use Lightning email templates or email template builder templates. To include a signature in those emails, use Sender merge fields in the template. In Personal and Developer editions, a Salesforce-specific tag line is added below your personal signature on all outbound emails
6. In the Composer section, select an email composer.
    - **Salesforce Email Composer**—Use the Salesforce email composer to send emails without leaving Salesforce. With this option, sent emails are logged in Salesforce and appear on the activity timeline. This is the default.
    - **Default Email Application**—Leave Salesforce to use your computer’s default email client.
7. In the Subscriptions section, select the subscription emails that you want to receive.
8. Save your changes.
9. If you changed your return email address, verify the change via your previous email.
    
    Salesforce sends a confirmation email to the email address on the My Email Settings page. Your new return email address takes effect when you click the link in that email.
    
    To resend the verification email for a change to your current return email address, from My Email Settings, click **Resend Verification Email**.
    
    ![The link to resend the verification email](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/email_settings_resend.png)
    
    If you no longer have access to the email on the My Email Settings page, contact your Salesforce admin.