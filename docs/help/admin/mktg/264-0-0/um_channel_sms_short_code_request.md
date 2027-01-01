---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 40ffb2d1aa313189052ece4b96956127817d3514eae75881800fa07873641778
title: Request a Short Code
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_sms_short_code_request.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_sms_short_code_request.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aab8e12ba261658a11429d257d87a4bdfbdaaf059f6b35687bd5c47bff9c8002
description: You can request a short code for sending SMS messages in the United States. Processing your short code request can take 8–12 weeks depending on how long it takes for carriers and aggregators to provide approval.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Request a Short Code

You can request a short code for sending SMS messages in the United States. Processing your short code request can take 8–12 weeks depending on how long it takes for carriers and aggregators to provide approval.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Lightning Experience</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><span>Salesforce <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions for Service Cloud AND Enterprise and Unlimited Editions with Marketing Cloud Next <strong class="uicontrol">Growth</strong> and <strong class="uicontrol">Advanced</strong> Editions</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not supported in <span>Government Cloud Plus</span></td></tr></tbody></table>

Before submitting the code request, you must meet these carrier audit standards to prevent multi-week approval delays.

- Your customer support email must use your official corporate brand domain. Don’t use generic webmail addresses like Gmail or Yahoo.
- SMS enrollment checkbox on your web forms must not be selected by default. Pre-checked consent boxes result in automatic carrier rejection.
- Web sign-up forms must explicitly include the opt-out keyword disclaimer, such as: _"Reply STOP to unsubscribe."_
- Don't use "test," "TBD," or "Toll-free" in your campaign summaries or sample copy.

1. Before you start, verify that you have a [registered brand](https://help.salesforce.com/s/articleView?id=mktg.um_channel_sms_shortcode_brand_request.htm&release=264.0.0&type=5 "Procuring a US short code is a regulated process that ensures messaging security and compliance. Use the self-service registration flow to register your brand and secure a 5 or 6-digit short code.")
2. From Setup, in the Quick Find box, enter SMS, and then select **SMS Codes**.
3. Click **Request Code**.
4. Select **United States** or **Canada** as the country.
5. Select **Short Code** for the code type, and then click **Next**.
6. To make sure that your new code is mapped to the correct app, select **Marketing Cloud Edition – Advanced/Growth** or **Marketing Cloud Next**.
7. Enter the brand and code and customization details.
    1. Select your approved brand.
    2. Enter the number of dedicated codes that you want to lease.
    3. Select the Search Type to find your code by a specific **Number**, a **State**, or a **Zip code**, or select **Random Short Code** so the registry automatically assigns a sequence.
8. Enter the basic campaign details.
    1. Verify that **Registered Brand ID** is auto-populated based on the selected brand.
    2. For **Program Name**, enter your public campaign name. This name must match your official trademark or corporate DBA.
    3. Select the **Short Code Type**: **Vanity** or **Random**.
    4. For **Message Cost Model**, select **FREE\_TO\_END\_USER (FTEU)** so subscribers aren’t charged, or select **STANDARD** to apply standard carrier message and data rates.
    5. Enter the phone number and email address for customer support contact.
9. Define opt-in methods that your business uses to gather phone numbers and explicit consent.
    1. Select how your customers opt in by selecting one of these options: **Keyword**, **Web**, **POS**, **IVR**, or **Other**.
    2. Enter the web address to your live corporate privacy policy and click **Next**.
10. Configure the Web Opt-In details.
    1. For **Opt-In Flow Details**, describe exactly where and how a user signs up on your site. For example, state that users opt in to receive messages through your official landing page while expressing interest in course registration.
    2. Specify the opt-in keywords users can text to sign up, such as JOIN or MUSIC.
    3. Enter the call-to-action text that prompts the user.
    4. Enter the automated opt-in success response for confirmation message.
        
        For example, "You have successfully subscribed to updates. Messages include course reminders and offers. Reply STOP to opt out."
11. Enter the mandatory keyword responses. These keywords define how subscribers can stop receiving marketing SMS messages or get assistance.
    1. Enter your opt-out keywords. The system defaults to standard keywords including STOP, QUIT, END, CANCEL, and UNSUBSCRIBE.
    2. Enter the opt-out message.
        
        For example, "You’ve been unsubscribed from \[Brand Name\] alerts. You receive no further messages. Reply START to resubscribe."
    3. Enter the help keywords, such as Help.
    4. Enter the help message.
        
        For example, "For help with \[Brand Name\] alerts, visit \[Website\] or call \[Phone\]. Reply STOP to unsubscribe. Message & data rates apply."
12. Enter compliance information.
    1. Enter a URL for Terms & Conditions.
    2. Enter a Privacy Policy URL.
    3. Enter your program description summary detailing transactional alerts, onboarding assistance, or promotional updates.
    4. To upload supporting files such as a program syllabus, trademark certifications, or website sign up form mockups, click **Attachments**.
    5. Enter internal notes or comments detailing your consent gathering methods and opt-out placement.
    6. Enter a comma-separated list of collaborator email addresses to receive carrier vetting status updates.
13. Select the confirmation checkbox: **I'm ready to submit this request**.
14. Submit your request.

You can save up to 10 drafts of your requests for brands, campaigns, and codes. Track your progress on the Open Requests tab of the SMS Codes page, where these statuses appear.

- Inactive: A code is available but you must provide more information before it can be activated. These codes can't be used to send SMS messages.
- Active: The code is available and ready to use for sending SMS messages.
- Blocked: The code is blocked due to an expired contract or compliance violations. These codes can't be used to send SMS messages.
- Disabled: The code is no longer available. You can’t renew this code or use it to send SMS messages.