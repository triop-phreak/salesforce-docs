---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0ac220d860d03b8a80843f75703a0f6b4f46529631c40ac03b2897b01aa8feda
title: Guide for Sending SMS Messages to Canada
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_sms_canada.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_sms_canada.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c4c04ae2aeed7814ea223744cb9c80e484fdde5e14e47d63e8571385d6256563
description: Review these guidelines and restrictions for using sender codes for SMS sending in Canada.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Guide for Sending SMS Messages to Canada

Review these guidelines and restrictions for using sender codes for SMS sending in Canada.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Lightning Experience</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><span>Salesforce <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions for Service Cloud AND Enterprise and Unlimited Editions with Marketing Cloud Next <strong class="uicontrol">Growth</strong> and <strong class="uicontrol">Advanced</strong> Editions</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not supported in <span>Government Cloud Plus</span></td></tr></tbody></table>

The information provided doesn’t, and isn’t intended to, constitute legal advice. Instead, all information is for general informational purposes only. Consult your own independent legal counsel for guidance on its use cases and applicable legal and industry requirements. SMS Messaging in Canada is highly regulated by carriers and applicable laws. Salesforce supports the use of sanctioned, carrier-approved short codes and 10-digit long codes (10DLCs) for SMS messaging in Canada. Unified Messaging doesn’t support MMS messaging.

## General Guidelines and Deliverability

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39778e94">Overview</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39778e97">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Overview" class="slds-cell-wrap" style="vertical-align:top;" headers="d39778e94 ">Country</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d39778e97 ">Canada</td>

          </tr>
          <tr class="">
            <td data-label="Overview" class="slds-cell-wrap" style="vertical-align:top;" headers="d39778e94 ">
              <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank">ISO 3166 Country Code</a>
            </td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d39778e97 ">CA</td>

          </tr>
          <tr class="">
            <td data-label="Overview" class="slds-cell-wrap" style="vertical-align:top;" headers="d39778e94 ">International Dialing Code</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d39778e97 ">1</td>

          </tr>
          <tr class="">
            <td data-label="Overview" class="slds-cell-wrap" style="vertical-align:top;" headers="d39778e94 ">Major Carriers</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d39778e97 ">
              <ul>
                <li>Rogers Wireless</li>

                <li>Telus</li>

                <li>Bell</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Overview" class="slds-cell-wrap" style="vertical-align:top;" headers="d39778e94 ">From Name Support</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d39778e97 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Overview" class="slds-cell-wrap" style="vertical-align:top;" headers="d39778e94 ">Unicode Support</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d39778e97 ">Yes, with limitations</td>

          </tr>
          <tr class="">
            <td data-label="Overview" class="slds-cell-wrap" style="vertical-align:top;" headers="d39778e94 ">International Code Support</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d39778e97 ">No, except 10DLC</td>

          </tr>
          <tr class="">
            <td data-label="Overview" class="slds-cell-wrap" style="vertical-align:top;" headers="d39778e94 ">Local Partner Required for Delivery</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d39778e97 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Overview" class="slds-cell-wrap" style="vertical-align:top;" headers="d39778e94 ">Message Length Maximum</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d39778e97 ">160 characters</td>

          </tr>
          <tr class="">
            <td data-label="Overview" class="slds-cell-wrap" style="vertical-align:top;" headers="d39778e94 ">Concatenation Support</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d39778e97 ">
              <p>Yes, for private codes only</p>
              <ul>
                <li>Dependent on aggregator route</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Supported Codes"><caption>Supported Codes</caption> <colgroup><col style="width:25%"> <col style="width:25%"> <col style="width:25%"> <col style="width:25%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td><td class="slds-cell-wrap" style="vertical-align:top;">Short Code</td><td class="slds-cell-wrap" style="vertical-align:top;">10DLC</td><td class="slds-cell-wrap" style="vertical-align:top;">From Name</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Supported</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Two-way Support</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Provisioning Time</td><td class="slds-cell-wrap" style="vertical-align:top;">10-12 weeks</td><td class="slds-cell-wrap" style="vertical-align:top;">1-4 weeks</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Comments</td><td class="slds-cell-wrap" style="vertical-align:top;">The timeline is an estimate only. Expect delays due to holidays and carrier network freeze periods, which vary by county and carrier, as well as the workload of the carrier’s provisioning teams.</td><td class="slds-cell-wrap" style="vertical-align:top;">The timeline is an estimate only. Expect delays due to holidays and carrier network freeze periods, which vary by county and carrier, as well as the workload of the carrier’s provisioning teams.</td><td class="slds-cell-wrap" style="vertical-align:top;">Messages sent with From Name are blocked.</td></tr></tbody></table>

## SMS Code Provisioning Guidelines

Short codes are registered and applied for and approved by carriers for each campaign. Make sure you vet your brand before a code is allocated. Short code registration is completed with a Mobile Approved Partner. Check out the list of approved partners for CA private short code acquisition services.

- [Accenture](https://www.accenture.com/us-en)
- [Capgemini](https://www.capgemini.com/us-en/)
- [Cloud for Good](https://cloud4good.com/)
- [Coastal Cloud](https://coastalcloud.us/)
- [Cognizant](https://www.cognizant.com/us/en)
- [Deloitte](https://www2.deloitte.com/us/en.html)
- [Dentsu (formerly Merkle and DEG)](https://www.dentsu.com/)
- [IBM](https://www.ibm.com/us-en?ar=1)
- [ListEngage](https://www.listengage.com/)
- [Magna Technology Group](https://www.magnatech.io/)
- [Monks (formerly Maverick Digital and Media.Monks)](https://media.monks.com/)
- [Vibable](https://vibable.com/)
- [Offprem Technology](https://offprem.tech/)
- [OSF Digital](https://osf.digital/)
- [VML (formerly Wunderman Thompson and Pierry Inc.)](https://www.wundermanthompson.com/)
- [Publicis Sapient (a subsidiary of Publicis Groupe)](https://www.publicissapient.com/)
- [PwC](https://www.pwc.com/)
- [Silverline](https://silverlinecrm.com/)
- [Slalom](https://www.slalom.com/)

For 10DLCs, you need to request three elements:

- [Brand request](https://help.salesforce.com/s/articleView?id=mktg.um_channel_sms_brand_request.htm&release=264.0.0&type=5 "You can request one brand per purchased 10-digit long code. Processing your brand request can take up to 5 business days, depending on the third-party SMS vetting partner to provide approval.")—Share your company’s details and how you plan to represent your brand in your messages.
- [Campaign request](https://help.salesforce.com/s/articleView?id=mktg.um_channel_sms_campaign_request.htm&release=264.0.0&type=5 "Before you can request a campaign, obtain a brand. You can request one campaign per purchased 10-digit long code. Although you can use up to 49 codes for a single campaign, we recommend you to use only one code per campaign. Processing your campaign request can take up to 10 business days, depending on the time needed for carriers and aggregators to provide approval.")—Provide sample messages and details about your specific messaging activities.
- [Code request](https://help.salesforce.com/s/articleView?id=mktg.um_channel_sms_10dlc_request.htm&release=264.0.0&type=5 "You can request a 10-digit long code for sending SMS messages in the United States. Processing your code request can take up to 2 business days, depending on how long it takes for carriers and aggregators to provide approval.")—Specify the nationality and type of number you want to use for sending messages.

Just like short codes, you must vet your brand before a 10DLC is allocated.

## MMS Code Provisioning Guidelines for Marketing Cloud Engagement

Make sure that your Canada short code supports MMS. A short code that supports MMS automatically includes SMS services. If you want to add MMS capability to an existing SMS short code program, you must have a services agreement. To optimize MMS messaging, see [MMS Guidelines](https://help.salesforce.com/s/articleView?id=004259607&type=1&language=en_US).

## Messaging Requirements

Use a call to action to engage your users. For example, send a prompt to a user to opt in to receive offers or enter a contest.

A call to action must include:

- Program name
- Message frequency
- Link to customer terms and conditions with privacy policy and help information

Terms and conditions must include:

- “Text STOP to stop”, including bold STOP
- “Text HELP for help”, including bold HELP
- A description of how the user opts in
- How the call to action is delivered. For example: web, in-store signage
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-unified_messaging-264-0-0-production-enus/b99c6e61-18ca-4a1a-bfc5-4998557cc782/images/icon_note.png)
    
    Note If you send a web form, text boxes can’t be pre-checked.
- An opt-in keyword that, if not a web form, must be in bold
- Screenshots of the call to action and message flow

## Limitations in Unicode Support

Unicode encoding is supported for SMS messages in Canada, but there are some limitations.

- Reduced character count—Unicode (UCS-2) encoding lets you send only 70 characters per message.
- Concatenation impact—Multi-part Unicode messages use more segments. For example, a 160-character message is split into three parts.
- Carrier filtering—Some CA carriers may filter, truncate, or fail to deliver messages if Unicode isn't used properly. Unicode-heavy content might also trigger spam filters.
- Unreliable delivery receipts—Delivery receipts may be unreliable with Unicode characters, especially when using 10DLC or shared short codes.

Use Unicode only when necessary, such as for names or text in non-Latin scripts. Keep messages short to avoid excessive segmentation. Avoid using emojis in critical alerts or regulatory messages. Use Unicode carefully because of the reduced message length and potential delivery issues. For critical communications, opt for GSM-7 encoding whenever possible.

## Restricted Content

Carriers can restrict messaging with the listed content:

- Content related to sex, hate, alcohol, firearms, and tobacco (SHAFT)
- Content relating to illegal substances, including cannabis and cannabis-related products, such as cannabidiol (CBD), vaping products or devices, marijuana or cannabis, or dispensaries
- SPAM, fraud, phishing
- Lead-generation programs
- Deceptive programs
- High-risk financial services, such as payday loans, short-term loans, third-party home and auto loans, student loans, and debt collection
- Debt forgiveness, debt consolidation, debt reduction, and credit repair programs
- Illegal prescriptions or drug endorsements
- Work and investment opportunities, such as work-from-home programs, job alerts from third-party recruiting firms, and risk investment opportunities
- Carrier competitive promotions
- Fraudulent or misleading messages
- Gambling
- Profanity
- Depictions or endorsement of violence
- Lead generation indicating the sharing of collected information with third parties
- Short code programs that solicit charitable or political donations that don’t comply with [Canadian Telecommunication Association](https://canadatelecoms.ca/) best practices.
- Abandoned shopping cart notifications without applicable consent
- Campaign types not in compliance with the [messaging principles and best practices](https://api.ctia.org/wp-content/uploads/2019/07/190719-https://www.txt.ca/wp-content/uploads/2023/08/Canadian-A2P-Messaging-Best-Practices-v1.0-August-2023.pdf), [Common Short Codes Infractions Guide](https://www.txt.ca/wp-content/uploads/2023/11/Common-Short-Code-Infractions-Guide-v1-September-2023.pdf), and any other legal regulatory body governing telecommunication systems in Canada

## Short Code Audits

The Canadian Telecommunication Association conducts weekly short code audits to identify violations, which include any deviations from best practice and code of conduct guidelines, such as:

- Missing links to Terms and Conditions or Privacy Policy webpages
- Mandatory keywords (for example, STOP and HELP) not displayed or nonfunctional
- Failure to disclose that standard message and date rates may apply.
- Discrepancies between the short code's current use case and its originally approved program

The timely resolution of these audits is crucial, as ‌failure to do so can result in short code suspension. Make sure that you maintain compliance and promptly address any audit notices.

## Best Practice and Compliance References

- [WMC Global Resources for Canada](https://www.wmcglobal.com/us-resources)
- [Mobile Marketing Association Advertising Guidelines](https://mmaglobal.com/policies/global-mobile-advertising-guidelines)