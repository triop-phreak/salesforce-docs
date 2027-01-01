---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f9303fa092607c5d35e12bd27be11eeabb662c9f623935b16441ed5aa501c9d1
title: Set Up Email Address Internationalization (EAI)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/emailadmin_eai_set_up.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.emailadmin_eai_set_up.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8b0c494186d15fe36471b1c12ad570bf9a0530800409830a30475befa5b4b957
description: Email Address Internationalization (EAI) allows non-Latin-based characters in email addresses when sending emails to and from Salesforce. You can choose whether emails containing a mix of American Standard Code for Information Interchange (ASCII) and international email addresses are sent as separate or single emails.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Set Up Email Address Internationalization (EAI)

Email Address Internationalization (EAI) allows non-Latin-based characters in email addresses when sending emails to and from Salesforce. You can choose whether emails containing a mix of American Standard Code for Information Interchange (ASCII) and international email addresses are sent as separate or single emails.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d75065e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d75065e63 ">To configure Email Address Internationalization:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d75065e63 ">Customize Application AND View Setup AND Email Administration</td>

          </tr>
        </tbody>
      </table>

Before enabling EAI, review the considerations and prepare your Salesforce org for the feature.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note Orgs created in Summer ’20 or later have EAI enabled by default.

1. From Setup, in the Quick Find box, enter Email Address Internationalization, and then select **Email Address Internationalization**.
2. Select **Allow international email addresses**.
3. Select your Mixed Recipient Addresses setting.
    
    - **Split**—Emails sent from Salesforce containing ASCII and EAI email addresses in the TO, CC, and BCC fields are split into two email messages. Delivery to the ASCII email address recipients succeeds. International emails are delivered successfully as long as the recipient’s Email Service Provider (ESP) and Mail Transfer Agent (MTA) support EAI. This setting is the default.
        
        ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)
        
        Important If you choose to send email from Salesforce using an EAI email address, selecting this option has no effect. A single email is sent because of the EAI email address in the from field.
    - **Allow**—Emails sent from Salesforce containing ASCII and EAI email addresses in the TO, CC, and BCC fields are sent as a single email. Delivery is only successful for recipients whose mail servers support internationalized emails.
    
    For more information on mixed address handling, see [Email Address Internationalization (EAI) Considerations](https://help.salesforce.com/s/articleView?id=sales.emailadmin_eai_considerations.htm&type=5&language=en_US).
4. Save your changes.

#### See Also

- [Email Address Internationalization (EAI) Considerations](https://help.salesforce.com/s/articleView?id=sales.emailadmin_eai_considerations.htm&release=264.0.0&type=5 "Understand the impact of Email Address Internationalization (EAI) on email address length and the number of allowed recipients per email. Review support limitations, best practices, and the changes to the character encoding returned through the API for email fields.")
- [Prepare for Email Address Internationalization (EAI)](https://help.salesforce.com/s/articleView?id=sales.emailadmin_eai_prepare.htm&release=264.0.0&type=5 "Take these steps before activating Email Address Internationalization (EAI). Make sure that UTF-8 support exists throughout the email’s path, update your integrations to support Unicode characters, and adopt the latest API version. We also recommend that custom fields storing email addresses are of the Email field type.")