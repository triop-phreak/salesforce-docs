---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a09ec37dabb85c033646359fa80e824485ac7cb001b323a63fd7269d56737e4c
title: Guide for Sending SMS Messages to Israel
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_sms_israel.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_sms_israel.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ee59ef34f8d74f838e036a63c24d7327214223499502847d3223366112b2f238
description: Review the guidelines and restrictions for sending SMS messages to recipients in Israel. This information is for general informational purposes only. This information doesn't, and isn't intended to, constitute legal advice. Consult your own independent legal counsel for guidance on use cases and applicable legal and industry requirements.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Guide for Sending SMS Messages to Israel

Review the guidelines and restrictions for sending SMS messages to recipients in Israel. This information is for general informational purposes only. This information doesn't, and isn't intended to, constitute legal advice. Consult your own independent legal counsel for guidance on use cases and applicable legal and industry requirements.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Overview">
      <caption>Overview</caption>
      <colgroup>
        <col>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">ISO 3166 Country Code</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">IL</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">International Dialing Code</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">972</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Major Carriers</td>

          <td class="slds-cell-wrap" style="vertical-align:top;"><a name="um_channel_sms_israel__ul_yg2_sdz_4dc"><!-- --></a>
            <ul id="um_channel_sms_israel__ul_yg2_sdz_4dc">
              <li>Cellcom Israel</li>

              <li>Pelephone</li>

              <li>Partner</li>

              <li>Hot Mobile</li>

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
          <td class="slds-cell-wrap" style="vertical-align:top;">Maximum Message Length</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">160 GSM 03.38 characters or 70 Unicode characters</td>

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

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Supported Codes"><caption>Supported Codes</caption> <colgroup><col style="width:20%"> <col style="width:20%"> <col style="width:20%"> <col style="width:20%"> <col style="width:20%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td><td class="slds-cell-wrap" style="vertical-align:top;">Short Code</td><td class="slds-cell-wrap" style="vertical-align:top;">International Long Code</td><td class="slds-cell-wrap" style="vertical-align:top;">Local Long Code</td><td class="slds-cell-wrap" style="vertical-align:top;">Alphanumeric Code</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Supported</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Two-way Support</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Provisioning Time</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">3 weeks</td><td class="slds-cell-wrap" style="vertical-align:top;">2 weeks</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Comments</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">--</td><td class="slds-cell-wrap" style="vertical-align:top;">Requires preregistration</td><td class="slds-cell-wrap" style="vertical-align:top;">Requires preregistration</td></tr></tbody></table>

## SMS Code Provisioning Guidelines

Use a custom alphanumeric code with an international long code set up for one-way sending marketing or transactional sends. Alphanumeric codes must be associated with the brand, enterprise, product, or service. These codes can include only alphanumeric characters or spaces. All messages must contain the enterprise, service, or brand name in the message content.

Local enterprises register with an international SMS code request form and an Israel long code request form.

## Restricted Content

You’re responsible for complying with local rules and regulations. To ensure compliance, familiarize yourself with the legislation of the local market. Failure to comply can result in service suspension, cancellation, and potential fines. Israel generally forbids content related, but not limited to, these products and services:

- Adult
- Drugs
- Gambling
- Politics

You can't send SMS messages to kosher mobile numbers, which use a combination of a kosher mobile phone and kosher SIM card. These phones received rabbinical approval and can only make and receive voice calls. Ensure that your contact list don't include kosher numbers as indicated by these exclusive number ranges:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Kosher Number Ranges">
        <caption>Kosher Number Ranges</caption>
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41869e307">Operator</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41869e310">Exclusive number ranges</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d41869e307 ">Bezeq</td>

            <td data-label="Exclusive number ranges" class="slds-cell-wrap" style="vertical-align:top;" headers="d41869e310 "><a name="um_channel_sms_israel__ul_vdl_hdb_zdc"><!-- --></a>
              <ul id="um_channel_sms_israel__ul_vdl_hdb_zdc">
                <li>972 2 80X-XXXX</li>

                <li>972 3 80X-XXXX</li>

                <li>972 4 80X-XXXX</li>

                <li>972 8 80X-XXXX</li>

                <li>972 9 80X-XXXX </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d41869e307 ">Pelephone</td>

            <td data-label="Exclusive number ranges" class="slds-cell-wrap" style="vertical-align:top;" headers="d41869e310 "><a name="um_channel_sms_israel__ul_nbd_ndb_zdc"><!-- --></a>
              <ul id="um_channel_sms_israel__ul_nbd_ndb_zdc">
                <li>972 50 41X-XXXX</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d41869e307 ">Cellcom</td>

            <td data-label="Exclusive number ranges" class="slds-cell-wrap" style="vertical-align:top;" headers="d41869e310 "><a name="um_channel_sms_israel__ul_u5r_mdb_zdc"><!-- --></a>
              <ul id="um_channel_sms_israel__ul_u5r_mdb_zdc">
                <li>972 52 71X-XXXX</li>

                <li>972 52 76X-XXXX</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d41869e307 ">Hot Mobile</td>

            <td data-label="Exclusive number ranges" class="slds-cell-wrap" style="vertical-align:top;" headers="d41869e310 "><a name="um_channel_sms_israel__ul_igl_qdb_zdc"><!-- --></a>
              <ul id="um_channel_sms_israel__ul_igl_qdb_zdc">
                <li>972 53 31X-XXXX</li>

                <li>972 53 41X-XXXX</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d41869e307 ">Partner</td>

            <td data-label="Exclusive number ranges" class="slds-cell-wrap" style="vertical-align:top;" headers="d41869e310 "><a name="um_channel_sms_israel__ul_vlf_sdb_zdc"><!-- --></a>
              <ul id="um_channel_sms_israel__ul_vlf_sdb_zdc">
                <li>972 54 84X-XXXX</li>

                <li>972 54 85X-XXXX</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d41869e307 ">Golan Telecom</td>

            <td data-label="Exclusive number ranges" class="slds-cell-wrap" style="vertical-align:top;" headers="d41869e310 "><a name="um_channel_sms_israel__ul_ykp_5db_zdc"><!-- --></a>
              <ul id="um_channel_sms_israel__ul_ykp_5db_zdc">
                <li>972 58 32X-XXXX</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d41869e307 ">Rami Levy</td>

            <td data-label="Exclusive number ranges" class="slds-cell-wrap" style="vertical-align:top;" headers="d41869e310 "><a name="um_channel_sms_israel__ul_lmm_vdb_zdc"><!-- --></a>
              <ul id="um_channel_sms_israel__ul_lmm_vdb_zdc">
                <li>972 55 67X-XXXX</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d41869e307 ">Cellact</td>

            <td data-label="Exclusive number ranges" class="slds-cell-wrap" style="vertical-align:top;" headers="d41869e310 "><a name="um_channel_sms_israel__ul_u2n_wdb_zdc"><!-- --></a>
              <ul id="um_channel_sms_israel__ul_u2n_wdb_zdc">
                <li>972 55 71X-XXXX</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d41869e307 ">Telzar</td>

            <td data-label="Exclusive number ranges" class="slds-cell-wrap" style="vertical-align:top;" headers="d41869e310 "><a name="um_channel_sms_israel__ul_l3m_xdb_zdc"><!-- --></a>
              <ul id="um_channel_sms_israel__ul_l3m_xdb_zdc">
                <li>972 55 98X-XXXX</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d41869e307 ">Veidan</td>

            <td data-label="Exclusive number ranges" class="slds-cell-wrap" style="vertical-align:top;" headers="d41869e310 "><a name="um_channel_sms_israel__ul_rdh_ydb_zdc"><!-- --></a>
              <ul id="um_channel_sms_israel__ul_rdh_ydb_zdc">
                <li>972 73 724X-XXXX</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d41869e307 ">&nbsp;</td>

            <td data-label="Exclusive number ranges" class="slds-cell-wrap" style="vertical-align:top;" headers="d41869e310 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

## Best Practices and Compliance References

Telecommunications in Israel are regulated by [Ministry of Communications](https://www.gov.il/he/departments/ministry_of_communications/govil-landing-page).