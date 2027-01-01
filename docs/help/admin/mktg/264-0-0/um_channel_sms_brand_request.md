---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2efcb7f5a14078940dcb40cf639655476bb8202f9ce856c57104cae8dd4702d1
title: Request a 10DLC Brand
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_sms_brand_request.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_sms_brand_request.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bb5df3e0cc7a7b200482699302b7865cffb354fcabfa1fd31a0379d0b13464df
description: You can request one brand per purchased 10-digit long code. Processing your brand request can take up to 5 business days, depending on the third-party SMS vetting partner to provide approval.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Request a 10DLC Brand

You can request one brand per purchased 10-digit long code. Processing your brand request can take up to 5 business days, depending on the third-party SMS vetting partner to provide approval.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Lightning Experience</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><span>Salesforce <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions for Service Cloud AND Enterprise and Unlimited Editions with Marketing Cloud Next <strong class="uicontrol">Growth</strong> and <strong class="uicontrol">Advanced</strong> Editions</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not supported in <span>Government Cloud Plus</span></td></tr></tbody></table>

Before you start your request, [collect this information](https://help.salesforce.com/s/articleView?id=mktg.um_channel_sms_samples.htm&release=264.0.0&type=5 "Use this information to create your opt-in, opt-out, and help messages for your SMS campaigns. All keywords are case-insensitive.").

1. In Setup, in the Quick Find box, enter Regulatory Compliance, and select **Regulatory Compliance**.
2. On the 10DLC and Short Code Brands tab, click **Register Brand**.
3. If you’re registering a standard local 10-digit phone number, select **10 DLC** and then click **Next**.
4. Enter your company details.
    1. Enter your company name exactly as it appears in your IRS documentation.
    2. Enter your 9-digit Employer Identification Number (EIN) or the equivalent official tax ID.
    3. Enter the public-facing brand name that your customers recognize.
    4. Select the country that issued your business tax ID.
    5. Select the **Country of Registration** where your business is legally incorporated.
    6. Select the industry that best describes your line of business.
        
        For example, Information Technology Services.
    7. Select the organization type such as private, public, or non-profit company.
    8. Enter the website address of your company. Make sure that the website is active and includes a privacy policy.
5. Enter the address and authorized contact details.
    
    1. Enter your business address details such as street address, city, state, ZIP code, and country. PO box address isn’t permitted for street address.
    
    1. Enter the name, email address, and phone number of the authorized support person managing the SMS account. Phone number must include the international country prefix code.
        
        For example, +1 or +61.
    2. Select your company’s relationship status with the brand.
        
        For example, no business history or existing relationship.
6. Submit your request.

You can review the progress of your request via status messages on the Regulatory Compliance page.

- New: Your request was submitted and is awaiting review.
- Pending Under Verification: Your brand purchase request is under review against government records.
- Waiting for Customer: Take action as required. The registration failed due to a name and tax ID mismatch, or your corporate website failed the privacy audit.
- Completed: Your brand is verified. You can now request for campaigns.

You can save a draft of your request and return to it later. Save up to 10 drafts of each type of request, including brands, campaigns, and codes.

You can also review the reasons for rejection. If the review process requires corrections, you can edit the request by clicking the arrow next to the request and selecting **Edit and Resubmit Request**.

If the request is rejected twice, Salesforce emails your support contact to address the issue.

#### See Also

- [Sample SMS Message and Related Information for Unified Messaging](https://help.salesforce.com/s/articleView?id=mktg.um_channel_sms_samples.htm&release=264.0.0&type=5 "Use this information to create your opt-in, opt-out, and help messages for your SMS campaigns. All keywords are case-insensitive.")