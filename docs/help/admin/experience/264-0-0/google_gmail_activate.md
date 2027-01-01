---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6902be7b33424802b4e981934d349e1d385f242a315218fcc65ce511963368c4
title: Gmail™ in Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/google_gmail_activate.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.google_gmail_activate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5afd7eb37de815928d4bb364572851ffa28ee064a4ae739906cd3e2b7c51f874
description: Salesforce offers several options to integrate with Gmail. Your options depend on whether you are using Lightning Experience or Salesforce Classic.
products:
  - Experiences
release: "264"
---
# Gmail™ in Salesforce

Salesforce offers several options to integrate with Gmail. Your options depend on whether you are using Lightning Experience or Salesforce Classic.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions except <strong>Database.com</strong></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d42322e55">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42322e55 ">Activating Gmail options in Salesforce:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42322e55 ">Customize Application</td>

        </tr>
      </tbody>
    </table>

## Gmail Integration Options in Lightning Experience

In Lightning Experience, the following options are available to log emails and use Gmail:

 
| Option | Description |
| --- | --- |
| Send Through Gmail | For reps who spend most of their time in Salesforce, but want to use a Gmail account to send emails. Emails are composed in Salesforce, but are sent through a connected Gmail account, and appear in the Gmail Sent Folder. When Send through Gmail is enabled, the Activity History on leads and contacts includes a Compose Gmail button. Emails are logged to the records the email was sent from. See [Send Email Through Gmail or Office 365 in Lightning Experience](https://help.salesforce.com/s/articleView?id=sales.email_send_through_external.htm&type=5&language=en_US). |
| Gmail Integration | For reps who spend most of their time in their Gmail account. When emails are sent, reps select which Salesforce records to log the emails to. See [Gmail Integration](https://help.salesforce.com/s/articleView?id=sales.email_int_user_overview.htm&type=5&language=en_US). |
| Einstein Activity Capture | For users who prefer to have emails logged automatically. Einstein logs email activity from a connected client or device, including Gmail. See [Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.einstein_sales_aac.htm&type=5&language=en_US). |

## Gmail Integration Options in Salesforce Classic

In Salesforce Classic, you can integrate Gmail to Salesforce in the following ways:

- Gmail to Salesforce
- Gmail Buttons and Links

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_note.png)

Note The Gmail integration is also available for Salesforce Classic users. See [Gmail Integration](https://help.salesforce.com/s/articleView?id=sales.email_int_user_overview.htm&type=5&language=en_US).

Gmail to Salesforce lets you log emails automatically. It also lets you log chats you send from your Mails account as activities on leads, contacts, opportunities, and other records that support activity history. It’s important to know that after you activate Gmail to Salesforce, you can’t deactivate it.

To activate Gmail to Salesforce:

- From Setup, enter Email to Salesforce in the Quick Find box, then select **Email to Salesforce**. Confirm that it’s activated.
- From Setup, enter Google Apps Settings in the Quick Find box, then select **Google Apps Settings**.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_important.png)
    
    Important After you activate a Google Apps service in Salesforce, it’s visible to all your Salesforce users. To use these services, your users need Google Apps accounts on your domain. For more information, see [Get Started with Salesforce and Google Apps](https://help.salesforce.com/s/articleView?id=experience.google_setup_getstart.htm&release=264.0.0&type=5 "Google Apps is a suite of on-demand communication and collaboration services hosted by Google and designed for business users.").
- Set a Google Apps Administrative Contact and Google Apps Domain, then save your changes.

Gmail Buttons and Links adds **Gmail** links next to email fields on all records and adds **Compose Gmail** buttons in Activity History on leads and contacts. When you select a Gmail link or **Compose Gmail**, Salesforce automatically logs you in to your Gmail account and automatically populates the To field. If Gmail to Salesforce is activated, Salesforce also populates the BCC field with your Email to Salesforce address.

To activate Gmail Buttons and Links:

- From Setup, enter Google Apps in the Quick Find box, then select **Google Apps Settings**.
- In the Activate Google Apps Services list, click **Edit** next to Gmail Buttons and Links.
- To activate Gmail Buttons and Links, select Active.
- To add **Gmail** links next to all email fields (except email fields on pages under Setup), select Gmail Links
- To add **Compose Gmail** buttons in Activity History on leads and contacts, select Gmail Buttons.
- Read and indicate whether you agree to the Terms of Use.
- Click **Save**.

If you use Gmail Buttons and Links without Gmail to Salesforce, you can still use the Gmail links on contacts and leads. But keep in mind that Salesforce doesn’t log emails you send from your Gmail account. Salesforce also doesn’t automatically populate the BCC field on the Compose Mail window with an Email to Salesforce address.

#### See Also

- [Get Started with Salesforce and Google Apps](https://help.salesforce.com/s/articleView?id=experience.google_setup_getstart.htm&release=264.0.0&type=5 "Google Apps is a suite of on-demand communication and collaboration services hosted by Google and designed for business users.")
- [Gmail Help](http://support.google.com/mail/?hl=en)