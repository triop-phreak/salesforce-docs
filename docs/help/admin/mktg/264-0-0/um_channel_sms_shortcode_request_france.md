---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4ec20bed4eac1f5b54067626dad4fef3135ee1be179b7418c9d4e14bbbd843b5
title: Request a Short Code for Two-Way Sending
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_sms_shortcode_request_france.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_sms_shortcode_request_france.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 94103a1da21b3d889b3943c38ccbde0ad41467cbb333b36f87cbc5058cdfe225
description: To send high-volume, two-way SMS messages in France, request a short code.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Request a Short Code for Two-Way Sending

To send high-volume, two-way SMS messages in France, request a short code.

Before you set up SMS sending in France, review these requirements.

- Classify your messages as transactional or promotional. Transactional messages include time-sensitive information, such as one-time passwords, appointment reminders, banking alerts, and shipping updates. Promotional messages include marketing, sales, and brand engagement.
- Use a sender ID that matches your brand or trademark.
- Include an unsubscribe method in promotional messages.
- Use branded domains for links instead of public URL shorteners.
- Add the applicable standard SMS rate notice to your message content.

1. From Setup, in the Quick Find box, enter SMS, and then select **SMS Codes**.
2. Click **Request Code**.
3. Select **France** as the country.
4. Select **Short Code** for the code type.
5. Select the number of short codes you want to register, and click **Next**.
6. Select whether the messages are transactional or promotional.
7. Enter the brand names that relate to the short code.
8. Enter an identifier for the project.
9. Describe the program’s purpose.
10. Enter the exact custom responses that your platform sends.
    
    - Use the STOP response to confirm that the recipient has unsubscribed.
    - In the CONTACT or HELP response, provide support information, such as a website or phone number.
11. Select Lebara & SYMA support if your target audience includes users on these networks.
12. Submit your request.

You can view the status of the request in the **SMS Codes** tab.

- **New**: Your request is received and awaiting initial review.
- **Pending** or **Under-Verification**: Messaging partners are verifying the code request with carriers.
- **Waiting For Customer**: The request contains missing or incorrect information. Check your email for correction steps.
- **Completed**: The short code is active.