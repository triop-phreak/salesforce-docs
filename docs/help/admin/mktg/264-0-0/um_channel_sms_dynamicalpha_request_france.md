---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ba5f6ae71d47b23e0f2c46362d42dd3e3e95844a8c74a57a264ef3b74b19b909
title: Request a Dynamic Alpha Sender ID for One-Way Sending
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_sms_dynamicalpha_request_france.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_sms_dynamicalpha_request_france.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fa4ac196e4222cb372cacfb9b96d23e50443232e724b48e31882f8714dcdeae7
description: To send one-way branded SMS messages in France, request a Dynamic Alpha sender ID.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Request a Dynamic Alpha Sender ID for One-Way Sending

To send one-way branded SMS messages in France, request a Dynamic Alpha sender ID.

Before you set up SMS sending in France, review these requirements.

- Classify your messages as transactional or promotional. Transactional messages include time-sensitive information such as one-time passwords, appointment reminders, banking alerts, and shipping updates. Promotional messages include marketing, sales, and brand engagement.
- Use a sender ID that matches your brand or trademark.
- Include an unsubscribe method in promotional messages.
- Use branded domains for links instead of public URL shorteners.
- Add the applicable standard SMS rate notice to your message content.

1. From Setup, in the Quick Find box, enter SMS, and then select **SMS Codes**.
2. Click **Request Code**.
3. Select **France** as the country.
4. Select **Dynamic Alpha** for the code type.
5. Select the number of codes you want to register, and click **Next**.
6. Enter a name of 3–11 alphanumeric characters that identifies your legal entity or trademark.
    
    Don’t use special characters, spaces at the beginning or end, or generic names, such as SMS or INFO.
7. Select whether the messages are transactional or promotional.
8. If your messages contain links, enter the full destination URL.
9. Describe the purpose of the messaging program.
10. Enter the exact text of your SMS.
    
    For a promotional message, include a STOP instruction that points to a mobile-optimized unsubscribe URL or a dedicated opt-out phone number.
11. Enter the estimated number of SMS messages that you plan to send each month.
12. Submit your request.

You can view the status of the request in the **SMS Codes** tab.

- **New**: Your request is awaiting initial review..
- **Pending** or **Under-Verification**: Messaging partners are verifying the sender ID with French mobile operators.
- **Waiting For Customer**: Information is missing or the FromName was rejected. Check your email for details.
- **Completed**: The Dynamic Alpha sender ID is verified and ready for use.