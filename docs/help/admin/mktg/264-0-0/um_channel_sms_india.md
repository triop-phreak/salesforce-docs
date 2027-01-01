---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 27dc343f7a9655205b0e47abe2e5836d119f994173ee68ea237a19ea23de4d1a
title: Guide for Sending SMS Messages to India
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_sms_india.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_sms_india.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7276a1d270d926032f37ae23b41e11003b2d80812a4ee90306a8886ae1a90135
description: In India, the Telecom Regulatory Authority of India (TRAI) enforces strict Distributed Ledger Technology (DLT) guidelines to combat spam messages and streamline SMS campaigns. To send SMS messages in India, all businesses must register as a Principal Entity (PE) and get preapproval on their headers (sender IDs) and message templates.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Guide for Sending SMS Messages to India

In India, the Telecom Regulatory Authority of India (TRAI) enforces strict Distributed Ledger Technology (DLT) guidelines to combat spam messages and streamline SMS campaigns. To send SMS messages in India, all businesses must register as a Principal Entity (PE) and get preapproval on their headers (sender IDs) and message templates.

## General Guidelines and Deliverability

India is the second-largest mobile market in the world. Messaging growth continues to accelerate as rural areas in India get mobile coverage for the first time. Approximately 40% of the population uses smart phones. More than half of mobile devices are feature phones.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31135e44">Overview</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31135e47">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Overview" class="slds-cell-wrap" style="vertical-align:top;" headers="d31135e44 ">Country</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d31135e47 ">India</td>

          </tr>
          <tr class="">
            <td data-label="Overview" class="slds-cell-wrap" style="vertical-align:top;" headers="d31135e44 ">
              <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank">ISO 3166 Country Code</a>
            </td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d31135e47 ">IN</td>

          </tr>
          <tr class="">
            <td data-label="Overview" class="slds-cell-wrap" style="vertical-align:top;" headers="d31135e44 ">International Dialing Code</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d31135e47 ">91</td>

          </tr>
          <tr class="">
            <td data-label="Overview" class="slds-cell-wrap" style="vertical-align:top;" headers="d31135e44 ">Major Carriers</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d31135e47 "><a name="um_channel_sms_india__ul_sk5_k5d_gjc"><!-- --></a>
              <ul id="um_channel_sms_india__ul_sk5_k5d_gjc">
                <li>Vodafone Idea Limited</li>

                <li>Airtel</li>

                <li>Jio</li>

                <li>BSNL</li>

                <li>MTNL</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Overview" class="slds-cell-wrap" style="vertical-align:top;" headers="d31135e44 ">From Name/Alphanumeric Sender Code Support</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d31135e47 ">Yes, must comply with DLT guidelines</td>

          </tr>
          <tr class="">
            <td data-label="Overview" class="slds-cell-wrap" style="vertical-align:top;" headers="d31135e44 ">Unicode Support</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d31135e47 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Overview" class="slds-cell-wrap" style="vertical-align:top;" headers="d31135e44 ">International Code Support</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d31135e47 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Overview" class="slds-cell-wrap" style="vertical-align:top;" headers="d31135e44 ">Message Length Maximum</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d31135e47 ">160 characters</td>

          </tr>
          <tr class="">
            <td data-label="Overview" class="slds-cell-wrap" style="vertical-align:top;" headers="d31135e44 ">Concatenation Support</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d31135e47 ">Yes</td>

          </tr>
        </tbody>
      </table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Supported Codes"><caption>Supported Codes</caption> <colgroup><col style="width:20%"> <col style="width:20%"> <col style="width:20%"> <col style="width:20%"> <col style="width:20%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td><td class="slds-cell-wrap" style="vertical-align:top;">Private/Dedicated Short Code</td><td class="slds-cell-wrap" style="vertical-align:top;">Long Code</td><td class="slds-cell-wrap" style="vertical-align:top;">Alpha</td><td class="slds-cell-wrap" style="vertical-align:top;">Alpha Preregistration Required</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Marketing Cloud Next Supported</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes: If local, DLT registration is required.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Marketing Cloud Engagement Supported</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes: If local, DLT registration is required.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">2-Way Support</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Provisioning Time*</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">1 week for code provisioning. Doesn’t include time to complete registration for domestic India SMS services.</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">Local registration is subject to carrier registration and approval timelines as part of the TRAI and DLT framework. International registration requires no additional time.</td></tr></tbody></table>

Before you send SMS messages in India, link your account to the TRAI registry.

## Step 1: Register in the DLT Portal

All businesses must register as a Principal Entity on a DLT portal that is provided by an Indian telecom operator. To complete the principal entity registration, you must provide these documents.

- GST Certificate
- PAN card
- Letter of Authorization

For more information, see [DLT Registration Guide](https://www.vilpower.in/manuals/).

## Step 2: Register the Headers and Templates

To complete the PE-TM binding in the DLT portal, map your Principal Entity (PE) to the Telemarketer (TM) using these corporate details.

- **Telemarketer Entity Name:** `Sinch Cloud Communication Services India Private Limited`
- **TM ID:** `102502720000073897`

After your principal entity is approved, register your Headers (6-character Sender IDs) and Message Templates (message content) in the DLT portal. After your templates are approved, download them in .csv format.

You can manage your headers and templates through one of these TRAI-authorized DLT portals.

- [ViIPower (Vodafone Idea)](https://www.vilpower.in/)
- [TrueConnect (Reliance Jio)](https://trueconnect.jio.com/)
- [Airtel DLT](https://dlt-connect.airtel.in/)
- [Tata DLT](https://telemarketer.tatateleservices.com/)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-unified_messaging-264-0-0-production-enus/b99c6e61-18ca-4a1a-bfc5-4998557cc782/images/icon_note.png)

Note To avoid carrier rejection, all the variables in your templates must be tagged to `{#numeric#}, {#alphanumeric#}, or {#url#}` placeholders as per the 2026 TRAI guidelines. For more information, see the [Header Verification Guide](https://www.vilpower.in/static/link_documents/usermanuals/Verify-Headers.pdf) and [Template Verification Guide](https://www.vilpower.in/static/link_documents/usermanuals/Verify-Content-Templates.pdf).

## Step 3: Upload the .csv to Salesforce DLT Setup

After you download the approved .csv from the DLT portal, you must upload it to the **India DLT Headers & Templates** page within Salesforce Setup. For detailed steps, see [Upload DLT Headers and Templates](https://help.salesforce.com/s/articleView?id=mktg.um_channel_sms_dlt_template_india.htm&release=264.0.0&type=5 "To send SMS messages in India and comply with Telecom Regulatory Authority of India (TRAI) regulations, upload your registered brand headers and templates in Salesforce Setup. This process verifies the SMS traffic through the Distributed Ledger Technology (DLT).").

Before you upload your DLT templates, keep these considerations in mind.

- Each tenant supports only one PEID. Make sure that you enter the ID correctly; it cannot be modified or updated after it’s saved.
- Salesforce Setup doesn’t automatically validate your entry against the Distributed Ledger Technology (DLT) registry. Double-check your registry details before saving.
- When uploading data via CSV, make sure that the file contains no more than 10,000 records per upload attempt.
- Don’t alter the column structures or default content format of the CSV template. Editing the columns can introduce unsupported characters, corrupting the file, and causing template validation errors.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-unified_messaging-264-0-0-production-enus/b99c6e61-18ca-4a1a-bfc5-4998557cc782/images/icon_note.png)

Note To make sure the records are successfully associated with your brand's regulatory profile, your CSV filename begins with the 19-digit Principal Entity ID (PEID). For example, `1102233445566778899_file.csv`.

## Compliance Requirements

For successful message delivery, adhere to these regulatory standards.

- Achieve high message throughput (MPS) by completing the DLT registration.
- Approvals for Principal Entity and SMS headers can take up to 4 days.
- Every template must include a valid `Consent_Type` categorized as `Implicit`, `Explicit`, or `Transactional` to align with recipient permissions.
- Promotional SMS messaging is permitted only between 10:00 AM and 9:00 PM. You can send transactional and OTP messages at any time.
- Strict adherence to TRAI guidelines is mandatory. When you send unapproved templates or use unregistered headers, carriers can block and fine you.

## Marketing Cloud Engagement DLT Support

Marketing Cloud Engagement supports upload of DLT templates. Review these resources for more details.

- [DLT Template Setting for SMS Messages in India](https://help.salesforce.com/s/articleView?language=en_US&id=mktg.mc_moc_dlt_template_settings.htm&type=5)
- [Use DLT Template in an SMS Message](https://help.salesforce.com/s/articleView?id=mktg.mc_moc_use_dlt_template_in_sms.htm&type=5&language=en_US)

## Troubleshoot DLT Template Errors

Identify and resolve DLT template issues during the upload or activation process.

 
| Reason | Resolution |
| --- | --- |
| PEID mismatch | Verify that the 19-digit PEID in your CSV filename is an exact match for the PEID in the **India DLT Headers & Templates** page. |
| Encoding issues | DLT templates can’t contain non-UTF-8 characters. Indian carriers reject special characters that aren’t UTF-8 compliant. |

## Restricted Content

Messages that contain this content are forbidden:

- Adult or sexual content
- Political content
- Gambling content
- Religious content