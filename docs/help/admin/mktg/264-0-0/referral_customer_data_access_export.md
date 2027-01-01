---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c150988fbd36bb3fec9d1c86e35c6962fe6a1b4b010589a4bcc4448343f4e9c6
title: Data Access and Export for Referral Marketing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_customer_data_access_export.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_customer_data_access_export.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1625624ced09cfea8974b5cf3559a8577a32b0249c01bebb02e9d2b75a22be2c
description: When your customers request it, prepare and pack up the data that you received from them to comply with data protection and privacy regulations. Determine the best way to work toward complying with the regulations that apply to your company.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Data Access and Export for Referral Marketing

When your customers request it, prepare and pack up the data that you received from them to comply with data protection and privacy regulations. Determine the best way to work toward complying with the regulations that apply to your company.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing</td></tr></tbody></table>

Some laws require your company to let customers take their data with them. Here’s a couple of regulations that are important to many companies that collect and process their customer data:

- General Data Protection Regulation (GDPR), European Union
- Customer Contracts

If you have customers or users who want to take the data that you received from them, review these common requests.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5585e87">Common Customer Request</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5585e90">Actions to Consider</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5585e93">Things to Consider</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Common Customer Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d5585e87 ">An advocate asked for the personal data that we collected from them and their referral
            program activity details.</td>

          <td data-label="Actions to Consider" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d5585e90 ">
            <p>
              <a href="https://developer.salesforce.com/docs/atlas.en-us.dataLoader.meta/dataLoader/exporting_data.htm" target="_blank">Export Data</a>
            </p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=analytics.rd_reports_build.htm&amp;language=en_US" target="_blank">Build a Report</a>
            </p>
          </td>

          <td data-label="Things to Consider" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d5585e93 ">
            <p>Consider which data format best suits your customer’s needs.</p>
            <p style="margin-bottom:0;">You can use
              Data Loader to download and share CSV files of a customer's data. See <a href="https://developer.salesforce.com/docs/atlas.en-us.dataLoader.meta/dataLoader/data_loader_intro.htm" target="_blank">Data Loader Guide</a>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Common Customer Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d5585e87 ">A referred friend asked for the personal data that we collected from them and their
            referral program activity details.</td>

        </tr>
        <tr class="">
          <td data-label="Common Customer Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d5585e87 ">
            <p>My company received a legal hold on certain customer records.</p>
            <p style="margin-bottom:0;">And a court order requires us to provide the data that’s relevant to a specific
              customer.</p>
          </td>

          <td data-label="Actions to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d5585e90 ">
            <p style="margin-bottom:0;">
              <a href="https://developer.salesforce.com/docs/atlas.en-us.dataLoader.meta/dataLoader/exporting_data.htm" target="_blank">Export Data</a>
            </p>
          </td>

          <td data-label="Things to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d5585e93 ">
            <p>When you export this customer’s data:</p>
            <ul>
              <li>Retain a copy for restriction of processing purposes.</li>

              <li>Provide a copy for the court order.</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/images/icon_tip.png)

Tip To learn about how you can access and export data in Marketing Cloud Engagement, see [Data Access and Export for Marketing Cloud Engagement](https://help.salesforce.com/s/articleView?id=xcloud.data_portability_marketing.htm&language=en_US).

#### See Also

- [_Salesforce Help_: Data Access and Portability: Give Customers Their Data when They Want It](https://help.salesforce.com/s/articleView?id=xcloud.data_portability.htm&language=en_US)