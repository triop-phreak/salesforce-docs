---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 70d56f42ff85746f1606c45b1d527fdbf8c3f9a30b2e266832401b0a64bae63e
title: Add Your Custom Brand to Email Notifications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/collab_admin_email_customize.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.collab_admin_email_customize.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d9bda121320ee78ca64b5ebfccefb563aa5a6e0b86130a020967188bd7518bc5
description: Customize your company’s Chatter email notifications to show your company’s sender information, footer text, and footer logo.
products:
  - Experiences
release: "264"
---
# Add Your Custom Brand to Email Notifications

Customize your company’s Chatter email notifications to show your company’s sender information, footer text, and footer logo.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Contact Manager</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d10501e83">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10501e83 ">To customize Chatter email settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10501e83 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Email Settings in the Quick Find box, then select **Email Settings**.
2. Enter custom values for the email sender’s name and address to replace the default values.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_note.png)
    
    Note If you change the sender’s email address, we send a verification email to the new address. The change is pending, and we continue to use the existing address while we await verification. The requested address doesn’t take effect until you click the confirmation link in the email. If verification is already pending for a new email address, and you specify a different new address, we retain the latest value and use that value for verification.
    
    If you enter a custom value for the sender’s address and you have enabled mail relay, your Chatter emails use the relay.
3. Customize what displays in the footer of Chatter emails.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_note.png)
    
    Note
    
    - All Chatter emails display the Chatter logo and Salesforce information unless you replace them with your organization’s own logo and information.
    - If you previously customized the logo or footer text and want to restore the default values, use the API to set these fields to `null`.
    
    1. To replace the default Chatter logo, choose a logo.
        
        The logo must be an existing document in the Documents tab and must be marked Externally Available Image. Images of 150 x 50 pixels on a transparent background work best.
    2. To replace the default footer text, enter up to 765 characters.
        
        The default text includes the Salesforce name and physical address. We recommend including your org’s physical address to comply with applicable anti-spam laws.
4. Click **Save**.

#### See Also

- [Chatter Email Settings and Branding](https://help.salesforce.com/s/articleView?id=experience.collab_admin_email_settings.htm&release=264.0.0&type=5 "You can change the format of your company’s outgoing emails and control whether users receive email notifications.")