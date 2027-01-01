---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8c56a13cc69662b1390e5c786a032a58989d996b626574f9305fe25bf119d9da
title: Guide for Sending SMS Messages to Australia
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_sms_australia.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_sms_australia.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7a151bb9fea85368a1f283f94a094ca070de315e6f974b9a66b89e3baabf9b98
description: Review the guidelines and restrictions for sending SMS messages to recipients in Australia. This information is for general informational purposes only. This information doesn't, and isn't intended to, constitute legal advice. Consult your own independent legal counsel for guidance on use cases and applicable legal and industry requirements.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Guide for Sending SMS Messages to Australia

Review the guidelines and restrictions for sending SMS messages to recipients in Australia. This information is for general informational purposes only. This information doesn't, and isn't intended to, constitute legal advice. Consult your own independent legal counsel for guidance on use cases and applicable legal and industry requirements.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Overview">
      <caption>Overview</caption>
      <colgroup>
        <col>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">ISO 3166 Country Code</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">AU</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">International Dialing Code</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">61</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Major Carriers</td>

          <td class="slds-cell-wrap" style="vertical-align:top;"><a name="um_channel_sms_australia__ul_yg2_sdz_4dc"><!-- --></a>
            <ul id="um_channel_sms_australia__ul_yg2_sdz_4dc">
              <li>Telstra</li>

              <li>Optus</li>

              <li>Vodafone Australia</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Alphanumeric Code Support</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Yes</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Unicode Support</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Yes</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Maximum Message Link</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">160</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Concatenation Support</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Yes</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Shortened URLs</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Yes</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Long URLs in Message</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Yes</td>

        </tr>
      </tbody>
    </table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Supported Codes"><caption>Supported Codes</caption> <colgroup><col style="width:20%"> <col style="width:20%"> <col style="width:20%"> <col style="width:20%"> <col style="width:20%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td><td class="slds-cell-wrap" style="vertical-align:top;">Short Code</td><td class="slds-cell-wrap" style="vertical-align:top;">International Long Code</td><td class="slds-cell-wrap" style="vertical-align:top;">Local Long Code</td><td class="slds-cell-wrap" style="vertical-align:top;">Alphanumeric Code</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Supported</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Two-way Support</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Provisioning Time</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">1 week</td><td class="slds-cell-wrap" style="vertical-align:top;">1 week</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Comments</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">Requires preregistration</td><td class="slds-cell-wrap" style="vertical-align:top;">Requires preregistration</td></tr></tbody></table>

## SMS Code Provisioning Guidelines

When requesting for SMS code for Australia, choose between one-way or two-way sending capabilities based on your campaign requirements.

- Use a custom alphanumeric code with an international long code set up for one-way sending. Alphanumeric codes must be associated with the brand, enterprise, product, or service. These codes can include only alphanumeric characters or spaces. Your codes require a minimum of 3 characters and can’t exceed 11 characters.
- Use a long code for two-way sending. Australian long codes are categorized into three tiers, each offering a different balance between ease of brand recall and cost, allowing you to choose the right long code based on your campaign goals and budget.<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Long Code Category">
            <caption>Long Code Category</caption>
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44902e276">CATEGORY</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44902e279">use case</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44902e282">Example</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="CATEGORY" class="slds-cell-wrap" style="vertical-align:top;" headers="d44902e276 ">Gold</td>

                <td data-label="use case" class="slds-cell-wrap" style="vertical-align:top;" headers="d44902e279 ">Gold numbers are premium vanity long codes designed for maximum brand
                  recall, making them ideal for high-visibility marketing campaigns where ease of
                  remembering is important.</td>

                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d44902e282 ">
                  <ul>
                    <li>
                      <p>04XX 000 000</p>
                    </li>

                    <li>
                      <p>04XX 888 888</p>
                    </li>

                    <li>
                      <p>04XX 555 555</p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="CATEGORY" class="slds-cell-wrap" style="vertical-align:top;" headers="d44902e276 ">Silver</td>

                <td data-label="use case" class="slds-cell-wrap" style="vertical-align:top;" headers="d44902e279 ">Silver numbers offer a middle-ground solution with rhythmic, logical
                  patterns that provide professional appeal and reasonable ease of remembering at
                  a more accessible price point than Gold tier options.</td>

                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d44902e282 ">
                  <ul>
                    <li>
                      <p>04XX 123 123</p>
                    </li>

                    <li>
                      <p>04XX 10 20 30</p>
                    </li>

                    <li>
                      <p>04XX 500 600</p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="CATEGORY" class="slds-cell-wrap" style="vertical-align:top;" headers="d44902e276 ">Standard</td>

                <td data-label="use case" class="slds-cell-wrap" style="vertical-align:top;" headers="d44902e279 ">Standard numbers are cost-effective, randomly assigned long codes perfect
                  for transactional messaging where brand recall isn't required and budget
                  efficiency is the priority.</td>

                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d44902e282 ">04XX 927 461</td>

              </tr>
            </tbody>
          </table>

## Business Roles for Registering Codes

Register alphanumeric codes for your own brand or as an authorized representative for other brands. To register codes for other brands, select one of these business roles.

- Entity Associate: A marketing agency that sends messages on behalf of its clients' brands.
- Electronic Messaging Service Provider (EMSP) Partner: A software platform, such as a CRM, that uses Sinch to send messages for its clients' brands. As an EMSP partner, you need a Sinch agreement.

## Restricted Content

You’re responsible for complying with local rules and regulations. To ensure compliance, familiarize yourself with the legislation of the local market. Failure to comply can result in service suspension, cancellation, and fines.

## Best Practices and Compliance References

Telecommunications in Australia are regulated by these agencies:

- [Australian Mobile Telecommunications Association (AMTA)](https://www.amta.org.au/)
- [Australian Communications and Media Authority (ACMA)](https://www.acma.gov.au/)
- [Australian Competition and Consumer Commission (ACCC)](https://www.accc.gov.au/)
- [Industry Alliance Ltd Industry Code](https://www.commsalliance.com.au/__data/assets/pdf_file/0015/72150/C661_2022.pdf)

Consider using separate alphanumeric codes for marketing and transactional sends.