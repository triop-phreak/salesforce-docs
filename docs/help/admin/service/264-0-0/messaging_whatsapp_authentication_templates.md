---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 996e8cc9995bf89d8886931eb9fd60bcf914cd6352e636ff15e5fca77c80e287
title: Create WhatsApp Authentication Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/messaging_whatsapp_authentication_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.messaging_whatsapp_authentication_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9b0b57c30ab3232daa66e8be23acfb37eda482bd5eadaa5fadf0ab20f98a13bf
description: Send one-time verification codes to customers on WhatsApp to verify their identity during checkout, login, appointment confirmation, or other security-sensitive interactions.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Create WhatsApp Authentication Templates

Send one-time verification codes to customers on WhatsApp to verify their identity during checkout, login, appointment confirmation, or other security-sensitive interactions.

- Your org has an active WhatsApp Business Account (WABA) connected to Salesforce.
- Authentication templates work on both UCP and Enhanced WhatsApp channels.
- Templates must be approved by Meta before agents, bots, or Agentforce can send them.
- Authentication templates are metered per message (not per conversation) via Triggered Outbound Messages for WhatsApp.

 
| To do this | You need |
| --- | --- |
| Create messaging components | Customize Application AND View Setup and Configuration, OR System Administrator |

1. From Setup, enter Messaging Components in the Quick Find box, then select **Messaging Components**.
2. Click **New Component**.
3. Select **Notification**, then click **Next**.
4. Enter the plain text version of your message and click **Next**.
5. Enter a name and description for the component, then click **Done**. The Messaging Component Builder opens.
6. Click **Add Format** and select **External Template**, then click **Done**.
7. From the dropdown, select your WhatsApp Business Account, then click **Done**.
8. Click **Create New** to create an authentication template, and select the **Authentication** template type.
9. Configure the template content:
    
    - **Body text** (preset): `<VERIFICATION_CODE> is your verification code.` The verification code is populated dynamically when the template is sent. Configure the code using a constant or parameter.
    - **Security disclaimer** (optional): For your security, do not share this code.
    - **Expiration warning** (optional): This code expires in a specified number of minutes. Enter the number of minutes in the minutes text field.
10. Select a button type. Choose **Copy Code** to add a button the customer taps to copy the verification code.
11. Click **Save** to save your changes and then click **Activate** to submit the template to Meta for approval.
12. After Meta approves the template, activate the component.

**Request Phone Number Template**

If the customer record doesn't have a phone number, send a Request Phone Number template first to collect it. Follow steps 1-8 above, but select **Utility** or **Marketing** as the template category. Add a Request Contact Info button type. When the end user receives the template and provides their phone number, the Salesforce record is updated. After the phone number is on file, authentication templates can be sent to that customer. Create a flow to automate the full sequence: send the Request Phone Number template, wait for the phone number update, then send the authentication template.

**Agent and Bot Experience**

- Agents see the template name in the template selection wizard and can select and send approved authentication templates.
- For privacy, agents, bots, and Agentforce see only the name of the authentication template in their preview. The verification code content isn't visible to agents, bots, or Agentforce.
- Bots and Agentforce send authentication templates through flows by selecting an approved template in the Send Conversation Messages flow action.

**Considerations**

- The body text format is fixed by Meta. You can't customize the verification code message beyond the optional disclaimer and expiration warning.
- All template text lengths, button text lengths, and verification code lengths must comply with Meta guidelines.
- The template status must be in Draft before submission to Meta.
- If Meta rejects the template, an error message on the Messaging Components page indicates which Meta rules were violated. Edit the template and resubmit.
- Templates and changes sync between Salesforce and your WABA.
- The component renders in the customer's preferred language based on the Messaging End User Language.
- Authentication templates are tracked via Triggered Outbound Messages for WhatsApp. The conversation-based pricing model doesn't apply; these templates are charged per message.