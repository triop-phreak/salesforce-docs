---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 597f32b230a2d0858bc6c6ac9da2fc02ee4cfb71f8f26ffc3943291dc96edc4c
title: Request a Short Code
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_sms_shortcode_request_canada.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_sms_shortcode_request_canada.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d9a369ea99c911fd51ffea2867598c537cd34fe9eb6b6ac2054c5a40fa655f23
description: To send high-volume text messages in Canada, you must register a dedicated 5-digit or 6-digit short code. The Canadian Wireless Telecommunications Association (CWTA) manages the registration process on behalf of Canadian mobile network operators.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Request a Short Code

To send high-volume text messages in Canada, you must register a dedicated 5-digit or 6-digit short code. The Canadian Wireless Telecommunications Association (CWTA) manages the registration process on behalf of Canadian mobile network operators.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Lightning Experience</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><span>Salesforce <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions for Service Cloud AND Enterprise and Unlimited Editions with Marketing Cloud Next <strong class="uicontrol">Growth</strong> and <strong class="uicontrol">Advanced</strong> Editions</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not supported in <span>Government Cloud Plus</span></td></tr></tbody></table>

To complete this process, upload a completed CWTA Common Short Code Application Form (PDF). Before you upload the form, verify that these carrier audit requirements are met to prevent rejection.

- All contact, billing, and support email addresses must use your registered corporate domain. Personal or generic domains such as `@gmail.com` aren't accepted.
- Configure automated keyword responses in English and French.
- All mandatory keyword responses must be under the 160-character limit.
- Your corporate website privacy policy must be live and explicitly state that mobile opt-in data is confidential and not shared with third-party affiliates for marketing purposes.
- Digital opt-in checkboxes on your website should be unchecked by default. Pre-checked boxes are prohibited.
- Message templates shouldn't use public or generic URL shorteners such as `bit.ly`. Only custom, brand-owned short domains are allowed.

1. From Setup, in the Quick Find box, enter SMS, and then select **SMS Codes**.
2. Click **Request Code**.
3. Select **Canada** as the country.
4. Select **Short Code** for the code type, and then click **Next**.
5. Select the number of short codes you want to register, and click **Next**.
6. Review the short code request overview screen, and click **Next**.
7. In the Contact Details section, enter the official legal name of your company exactly as it appears on your Canadian corporate registration or tax records, and click **Next**.
8. In the Company Details section, enter your consumer-facing brand name, corporate website URL, and registered corporate address.
9. Download the CWTA Common Short Code Application Form template.
10. Fill out the required sections in Short Code Application Form based on these formatting and compliance requirements.
    1. Enter your registered corporate name, primary contact person, and physical corporate mailing address.
        
        If you are a registered charity, select **Yes** for **Not-for-Profit** status and provide your 9-digit Canadian Business Number and Canada Revenue Agency (CRA) Registration Number.
    2. Complete the billing details if your billing or accounts payable department uses a different address than your primary corporate address.
    3. For Application Type, select **New** or **Migration** if you are transferring an active short code from another provider.
    4. Enter up to three short code preferences in order of choice. You can verify number availability on the national short code registry website.
    5. Select **Request all carriers** to ensure messaging reach across all Canadian carrier networks.
    6. Select the program types that apply to your use case.
    7. Select the languages and geographic regions for your target audience. If your audience includes subscribers in Québec, selecting French is legally required.
    8. Describe your business, your target audience, and how the short code will be used.
        
        For example, \[Company Name\] provides an educational platform. This short code sends class schedule reminders, two-factor authentication security codes, and account status notifications to registered users in Canada.
    9. Select the Preferred Customer Pricing: **Free-to-end-user (FTEU)** if your organization absorbs all messaging costs, or **Standard carrier pricing** if standard text messaging rates apply to the consumer.
    10. Enter the promotion and opt-in details describing exactly how customers discover your text program.
        
        For example, customers discover the program via our official website at _https://www.octavesonline.com__. During checkout or class booking, customers enter their phone number and check an unchecked checkbox confirming: 'I agree to receive transactional alerts from OctavesOnline at the number provided. Message and data rates may apply._
    11. Enter the call flow details and mandatory keywords.
        
        While standard text messages support higher character counts, responses to mandatory keywords must not exceed 160 characters.
        
          
        | Keyword | Required French Equivalent | Response Content |
        | --- | --- | --- |
        | HELP | AIDE | Program name, public customer support phone number or email address, data rate disclosure, and opt-out instructions. |
        | STOP | ARRET | Confirmation that the user has unsubscribed, confirmation that no further messages will be sent, and opt-in instructions to resume. |
    12. If your campaigns promote age restricted content like alcohol or cannabis, select **Yes** and confirm that age-gating filters are active before users can opt in.
    13. If your messaging program includes sweepstakes or prizes, confirm that no purchase is required to participate and that the full contest terms are accessible. If residents of Québec are eligible, confirm compliance with all Régie des alcools, des courses et des jeux (RACJ) filing requirements.
    14. In the **Roles of the Parties Involved** section, enter your public-facing brand name, a corporate domain email address, and your messaging aggregator partner.
    15. Provide estimated subscriber metrics and traffic patterns for **Message Volume Forecasts**.
    16. Enter the Customer Care/Support Information details such as phone number, email address, and help URL that will display in the national registry.
    17. Make sure the authorized corporate representative signs, dates, and prints their name on page 6 of the application form.
    18. Return to the open self-service setup wizard and click **Upload Files** to upload the signed PDF.
11. Submit your request.