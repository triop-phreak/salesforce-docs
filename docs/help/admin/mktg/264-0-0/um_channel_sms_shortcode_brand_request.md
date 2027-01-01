---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c735cf70280d359379f8ee626dabfdb8254f0c2b317bf5950ad56cf690beb4ce
title: Request a Short Code Brand
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_sms_shortcode_brand_request.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_sms_shortcode_brand_request.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1e801d20133c46e427d5a883341cc44c60cc359e45364c222a102463c84d62f7
description: Procuring a US short code is a regulated process that ensures messaging security and compliance. Use the self-service registration flow to register your brand and secure a 5 or 6-digit short code.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Request a Short Code Brand

Procuring a US short code is a regulated process that ensures messaging security and compliance. Use the self-service registration flow to register your brand and secure a 5 or 6-digit short code.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Lightning Experience</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><span>Salesforce <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions for Service Cloud AND Enterprise and Unlimited Editions with Marketing Cloud Next <strong class="uicontrol">Growth</strong> and <strong class="uicontrol">Advanced</strong> Editions</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not supported in <span>Government Cloud Plus</span></td></tr></tbody></table>

Before you begin, [collect this information](https://help.salesforce.com/s/articleView?id=mktg.um_channel_sms_samples.htm&release=264.0.0&type=5 "Use this information to create your opt-in, opt-out, and help messages for your SMS campaigns. All keywords are case-insensitive.").

- Locate your IRS Form SS-4. Your Legal Company Name and EIN should match this document to avoid instant rejection.
- Make sure that your website is live and includes a compliant privacy policy and terms of service.
- Identify an authorized support person who can access company email to complete the PIN verification.

1. In Setup, in the Quick Find box, enter Regulatory Compliance, and select **Regulatory Compliance**.
2. On the Brands tab, click **Register Brand**.
3. Select **US Short Code** for the brand type and then click **Next**.
4. Enter your company details.
    1. Enter your brand name and the Legal Company Name exactly as mentioned in your IRS documentation.
    2. For the **Doing Business As** field, enter an alternate brand name if it differs from your legal name.
    3. Select the [Entity Type](https://help.salesforce.com/s/articleView?id=mktg.um_channel_sms_shortcode_brand_requirements.htm&release=264.0.0&type=5 "Learn about the different entity, program, and short code types required for requesting a US short code brand."). Entity type is the legal structure that matches your tax registration.
    4. Select the [Program Type](https://help.salesforce.com/s/articleView?id=mktg.um_channel_sms_shortcode_brand_requirements.htm&release=264.0.0&type=5 "Learn about the different entity, program, and short code types required for requesting a US short code brand.") that best describes your campaign.
    5. Enter your Stock Market Symbol if you're a public company. For example, OO.
    6. Enter the website URL that includes a privacy policy, and then click **Next**.
5. To increase your brand trust score, enter your business details.
    1. Enter your 9-digit Federal Tax ID. To avoid rejection, make sure that your tax ID matches your legal name.
    2. Enter an optional 9-digit identifier for **Dun and Bradstreet (DUNS)**.
    3. Enter the Global Intermediary Identification Number (GIIN) number consisting of 19 characters.
    4. Enter the Legal Entity Identifier (LEI) consisting of 20 characters, and then click **Next**.
6. Enter the authorized support person’s full name, job title, phone number, email address, and then click **Next**.
7. Select the [Short Code Type](https://help.salesforce.com/s/articleView?id=mktg.um_channel_sms_shortcode_brand_requirements.htm&release=264.0.0&type=5 "Learn about the different entity, program, and short code types required for requesting a US short code brand.") and then click **Submit**.

After you submit these details, the authorized person receives an email from `verify@usshortcodes.com`. Click the link in your email and enter the PIN on the Short Code Registry or Aegis Mobile verification page. You must complete this process within 7 days of receiving the email. If the PIN expires, you must request for another PIN manually.

You can review the progress of your request via status messages on the Regulatory Compliance page.

- New: Your request was submitted and is awaiting review.
- Pending Under Verification: Your brand purchase request is under review against government records.
- Waiting for Customer: Take action as required. The registration failed due to a name and tax ID mismatch, or your corporate website failed the privacy audit.
- Pending: The request requires manual intervention due to an edge case, such as vendor technical issues, legal questions, or unique campaign details.
- Canceled: A user or internal stakeholder canceled the request.
- Completed: Your brand is verified. You can now request for campaigns.

You can save a draft of your request and return to it later. Save up to 10 drafts of each type of request, including brands, campaigns, and codes.

You can also review the reasons for rejection. If the review process requires corrections, you can edit the request by clicking the arrow next to the request and selecting **Edit and Resubmit Request**.

If the request is rejected twice, Salesforce emails your support contact to address the issue.