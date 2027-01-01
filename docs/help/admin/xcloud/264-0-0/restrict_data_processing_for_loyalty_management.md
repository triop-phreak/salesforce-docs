---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a61079ad16fc51b7c6d5915d60f9ccace166bd837c2c5250337a2f8697b9e81d
title: Restrict Data Processing for Loyalty Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/restrict_data_processing_for_loyalty_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.restrict_data_processing_for_loyalty_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cbef3cd277570dd8efaae5a3050a290b0a1e71238f88d9333cee9131ce003da5
description: When situations require you to do so, prevent the processing of your customers’ data. We give guidance to help you restrict forms of data processing. That way, you can work toward complying with the laws that are important to your company.
products:
  - Loyalty Management
release: "264"
---
# Restrict Data Processing for Loyalty Management

When situations require you to do so, prevent the processing of your customers’ data. We give guidance to help you restrict forms of data processing. That way, you can work toward complying with the laws that are important to your company.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Performance</strong>, <strong>Enterprise</strong>, <strong>Developer</strong>, and <strong>Unlimited</strong> Editions.</td></tr></tbody></table>

Some laws and regulations can require you and your company to sometimes restrict the processing of your customers’ data. We’ve listed a few of the laws that are important to many companies collecting and processing their customers’ data.If you encounter situations that require you to restrict data processing for any of your customers, review these common requests and the procedures related to them.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39092e69">Common Customer Request</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39092e72">Actions to Consider</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39092e75">Things to Consider</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Common Customer Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d39092e69 ">My company has received a legal hold for certain loyalty member records.</td>

          <td data-label="Actions to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d39092e72 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/articleView?id=exporting_data.htm&amp;type=5&amp;language=en_US" target="_blank">Export Data</a>
            </p>
          </td>

          <td data-label="Things to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d39092e75 ">
            <p>Export the customer’s data to retain it. You can also add notes for any other
              restrictions to processing until the legal hold is lifted.</p>
            <p style="margin-bottom:0;"> The implementation
              partner must ensure that they do not process inactive members.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Common Customer Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d39092e69 ">My loyalty program member told me that the personal data we have on file for them
            is inaccurate. Because of those errors, they want us to stop processing their data
            until we’ve verified the data’s accuracy. </td>

          <td data-label="Actions to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d39092e72 ">
            <p>
              <a href="https://help.salesforce.com/articleView?id=exporting_data.htm&amp;type=5&amp;language=en_US" target="_blank">Export Data</a>
            </p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/articleView?id=basics_deleting_records.htm&amp;type=5&amp;language=en_US" target="_blank">Delete Records</a>
            </p>
          </td>

          <td data-label="Things to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d39092e75 ">
            <p>Export the customer’s data to retain it. Then, delete the data from Salesforce.</p>
            <p style="margin-bottom:0;">Work with your customer to verify the data’s accuracy. Then, get their approval to
              resume processing the data.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Common Customer Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d39092e69 ">My loyalty program member canceled their participation in the loyalty program.
            Although we no longer need the data, the customer asked that we keep it because
            they’re involved in a legal proceeding that possibly needs the data.</td>

          <td data-label="Actions to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d39092e72 ">
            <p>
              <a href="https://help.salesforce.com/articleView?id=exporting_data.htm&amp;type=5&amp;language=en_US" target="_blank">Export Data</a>
            </p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/articleView?id=basics_deleting_records.htm&amp;type=5&amp;language=en_US" target="_blank">Delete Records</a>
            </p>
          </td>

          <td data-label="Things to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d39092e75 ">
            <p style="margin-bottom:0;">Export the customer’s data to retain it. Then, delete the data from Salesforce.</p>
          </td>

        </tr>
      </tbody>
    </table>

- General Data Protection Regulation (GDPR), European Union
- Federal Rules of Civil Procedure, United States