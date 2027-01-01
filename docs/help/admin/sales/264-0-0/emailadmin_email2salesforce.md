---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9f2244b19fbe29c38911e16205dc6d78ebd9d5fa0697033ae81532e7b95909a1
title: Enable Email to Salesforce for Your Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/emailadmin_email2salesforce.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.emailadmin_email2salesforce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 66caf6f2e3199cafd86ee504321ea5408b0b1e2fca4e9660ffc32a89490cb6af
description: Let your users add email to Salesforce records. Email to Salesforce lets users assign emails to leads, contacts, opportunities, and other specific records in Salesforce. That way, it’s easy to track sales-related communications.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Enable Email to Salesforce for Your Users

Let your users add email to Salesforce records. Email to Salesforce lets users assign emails to leads, contacts, opportunities, and other specific records in Salesforce. That way, it’s easy to track sales-related communications.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d151984e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d151984e64 ">To enable or disable Email to Salesforce:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d151984e64 ">Modify All Data</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Email to Salesforce in the Quick Find box, then select **Email to Salesforce**.
2. Click **Edit**.
3. Select **Active**.
4. If you plan to configure Email to Salesforce to verify the legitimacy of the sending server before processing a message, ensure that the senders who you expect to use Email to Salesforce support at least one of these [authentication protocols](https://help.salesforce.com/s/articleView?id=xcloud.emailadmin_deliverability.htm&type=5&language=en_US).
    
    - SPF
    - SenderId
    - DomainKeys
    
    Email to Salesforce accepts the email only if the sending server passes at least one of these protocols and doesn’t fail any of them.
    
    To configure Email to Salesforce to verify the legitimacy of the sending server before processing a message, select **Advanced Email Security Settings**.
5. Click **Save**.
6. To notify users that Email to Salesforce is activated, click **Send Notification Email**. Otherwise, click **Skip This Step**.

Salesforce creates a unique Email to Salesforce address for each user. Users view their Email to Salesforce address and customize their settings on the My Email to Salesforce page in their personal settings. For more information, see [How Does Email to Salesforce Work?](https://help.salesforce.com/s/articleView?id=sales.email_my_email_2_sfdc.htm&release=264.0.0&type=5 "When you send email from external email applications, use Email to Salesforce to automatically relate those emails to your Salesforce leads, contacts, opportunities, and other specific Salesforce records.").

#### See Also

- [How Does Email to Salesforce Work?](https://help.salesforce.com/s/articleView?id=sales.email_my_email_2_sfdc.htm&release=264.0.0&type=5 "When you send email from external email applications, use Email to Salesforce to automatically relate those emails to your Salesforce leads, contacts, opportunities, and other specific Salesforce records.")
- [Relate Emails to Your Salesforce Records Using Email to Salesforce](https://help.salesforce.com/s/articleView?id=sales.email_my_email_2_sfdc_using.htm&release=264.0.0&type=5 "Email to Salesforce lets you track your sales-related emails in Salesforce. Relate emails that you send with external email applications to leads, contacts, opportunities, and other specific Salesforce records.")