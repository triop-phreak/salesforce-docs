---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 81fb91fff6f95e158890dd7ccffaf0d7190091ade54490687509e9b20d872094
title: Create a Messaging Component for Contactless Signature
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_appointment_assistant_cs_messaging_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_appointment_assistant_cs_messaging_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 81c3246221e00ed6715c0b8b929d6fa607b4a0b6e8b64001e69ae49e745c3ffd
description: Create a messaging component for the message sent to customers for signing the service report.
products:
  - Field Service
release: "264"
---
# Create a Messaging Component for Contactless Signature

Create a messaging component for the message sent to customers for signing the service report.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available only if Digital Engagement is enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d89102e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d89102e78 ">To create a messaging component:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d89102e78 ">Configure Messaging</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Messaging, and then select **Messaging Components**.
2. Click **New Component**.
3. Click **Notification**, and then click **Next**.
4. Enter the plain text version of your automated message. Include the URL placeholder that lets customers navigate to the Experience Builder site that you configured for service report details and signatures. For example: {!DocumentRecipient.DigitalSignatureUrl}
5. Click **Next**.
6. Enter a name and description for your component. For example, Signature.
7. Click **Done**. The Messaging Component Builder opens.
8. In the left sidebar, click **Parameters**.
9. In the Custom Parameters section, click **New**.
10. Configure the URL parameter.
    
    - Name—A label for the parameter. For example, Digital Signature.
    - API Name—DigitalSignatureUrl
    - Type—**Text**
    - Object Type—**Document Recipient**
11. Click **Save**.
12. (Optional) In the left sidebar, click **Text** to further customize the plain text version of your automated message.
13. Save your changes.

#### See Also

- [Interactive Messaging Components](https://help.salesforce.com/articleView?id=service.messaging_components_parent.htm&language=en_US)