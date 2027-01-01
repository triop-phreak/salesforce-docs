---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4940a511bd971c1fa061dc7b105b2d0525cb0659e9749a219d6cee052b7120fa
title: Restrict Data Processing for Referral Marketing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_customer_data_processing.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_customer_data_processing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 54f4e2bd7272f11cd1cbd54616166fa83a0c1bcd1060ecd593309c1d84ba02f8
description: When situations require you to do so, prevent the processing of your customers’ data. We give guidance to help you restrict the forms of data processing. That way, you can work toward complying with the laws that are important to your company.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Restrict Data Processing for Referral Marketing

When situations require you to do so, prevent the processing of your customers’ data. We give guidance to help you restrict the forms of data processing. That way, you can work toward complying with the laws that are important to your company.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing</td></tr></tbody></table>

Some laws and regulations require you and your company to sometimes restrict the processing of your customer data. Here are a few laws that are important to all companies that collect and process their customer data. If you encounter situations that require you to restrict data processing for any of your customers, review these common requests and the procedures related to them.

- General Data Protection Regulation (GDPR), European Union
- Federal Rules of Civil Procedure, United States

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23755e84">Common Customer Request</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23755e87">Actions to Consider</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23755e90">Things to Consider</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Common Customer Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d23755e84 ">My company received a legal hold for certain advocate records.</td>

          <td data-label="Actions to Consider" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d23755e87 ">
            <p style="margin-bottom:0;">
              <a href="https://developer.salesforce.com/docs/atlas.en-us.dataLoader.meta/dataLoader/exporting_data.htm" target="_blank">Export Data</a>
            </p>
          </td>

          <td data-label="Things to Consider" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d23755e90 ">
            <p>Export the advocate’s data to retain it. You can also add notes for any other
              restriction to processing until the legal hold is lifted.</p>
            <p style="margin-bottom:0;">The implementation partner must ensure that they don’t process inactive
              members.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Common Customer Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d23755e84 ">My company received a legal hold for certain records of referred friends.</td>

        </tr>
        <tr class="">
          <td data-label="Common Customer Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d23755e84 ">An advocate told me that the personal data we have on file for them is
            inaccurate. Because of those errors, they want us to stop processing their data until
            we verify the accuracy of the data.</td>

          <td data-label="Actions to Consider" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d23755e87 ">
            <p>
              <a href="https://developer.salesforce.com/docs/atlas.en-us.dataLoader.meta/dataLoader/exporting_data.htm" target="_blank">Export Data</a>
            </p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=xcloud.basics_deleting_records.htm&amp;language=en_US" target="_blank">Delete Records</a>
            </p>
          </td>

          <td data-label="Things to Consider" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d23755e90 ">
            <p>Export the customer’s data to retain it. Then, delete the data from Salesforce.</p>
            <p style="margin-bottom:0;">Work with your customer to verify the accuracy of the data. Then, get their
              approval to resume processing the data.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Common Customer Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d23755e84 ">A friend who was referred to the brand told me that the personal data we have on
            file for them is inaccurate. Because of those errors, they want us to stop processing
            their data until we verify the accuracy of the data.</td>

        </tr>
        <tr class="">
          <td data-label="Common Customer Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d23755e84 ">An advocate opted out of the referral program and its promotions. Although we no
            longer need the data, the customer asked us to keep it because they’re involved in a
            legal proceeding that possibly needs the data.</td>

          <td data-label="Actions to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d23755e87 ">
            <p>
              <a href="https://developer.salesforce.com/docs/atlas.en-us.dataLoader.meta/dataLoader/exporting_data.htm" target="_blank">Export Data</a>
            </p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=xcloud.basics_deleting_records.htm&amp;language=en_US" target="_blank">Delete Records</a>
            </p>
          </td>

          <td data-label="Things to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d23755e90 ">
            <p style="margin-bottom:0;">Export the customer’s data to retain it. Then, delete the data from Salesforce.</p>
          </td>

        </tr>
      </tbody>
    </table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/images/icon_tip.png)

Tip To learn about how you can restrict data processing in Marketing Cloud Engagement, see [Restrict Data Processing for Marketing Cloud Engagement](https://help.salesforce.com/s/articleView?id=xcloud.restriction_of_processing_marketing.htm&language=en_US).

#### See Also

- [_Salesforce Help_: Restriction of Processing: Restrict How to Process Personal Data](https://help.salesforce.com/s/articleView?id=xcloud.restriction_of_processing.htm&language=en_US)