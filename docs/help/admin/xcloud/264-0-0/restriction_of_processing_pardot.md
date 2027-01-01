---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 432273c9b90a44b60f01ba751478ea41f3d2149d958c0bc406d3e93b1ede77a0
title: Restrict Data Processing in Account Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/restriction_of_processing_pardot.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.restriction_of_processing_pardot.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c9f5a344f72d861eec79f9a6ef61fbd08c88d68eebdc19be6531d3cbc42e4e6d
description: Various laws and regulations require you and your company to sometimes restrict the processing of your customers’ data, such as the EU General Data Protection Regulation and the U.S. Federal Rules of Civil Procedure. To comply with data protection and privacy regulations, you can prevent the processing of your customers’ data. Review this guidance to help you restrict forms of data processing. You can then address the compliance regulations that apply to your company.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Restrict Data Processing in Account Engagement

Various laws and regulations require you and your company to sometimes restrict the processing of your customers’ data, such as the EU General Data Protection Regulation and the U.S. Federal Rules of Civil Procedure. To comply with data protection and privacy regulations, you can prevent the processing of your customers’ data. Review this guidance to help you restrict forms of data processing. You can then address the compliance regulations that apply to your company.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

If you encounter situations that require you to restrict data processing for your customers, review these common requests and the procedures related to them.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3112e57">Customer Request</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3112e60">Actions to Consider</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3112e63">Things to Consider</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Customer Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d3112e57 ">My company received a legal hold for certain customer records.</td>

          <td data-label="Actions to Consider" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d3112e60 ">
            <ul>
              <li>
                <a href="https://help.salesforce.com/s/articleView?id=mktg.pardot_export_prospects.htm&amp;type=5&amp;language=en_US" target="_blank">Export Prospects</a>
              </li>

              <li>
                <a href="https://help.salesforce.com/s/articleView?id=mktg.pardot_delete_single_prospect.htm&amp;type=5&amp;language=en_US" target="_blank">Delete a Prospect</a>
              </li>

            </ul>
          </td>

          <td data-label="Things to Consider" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d3112e63 ">
            <p>Export the prospect’s data to retain it, and then archive the prospect in
              the recycle bin. </p>
            <p style="margin-bottom:0;">Consider that some activities unarchive the prospect. </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Customer Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d3112e57 ">My customer stopped doing business with us. Although we no longer need their data, they
            asked that we keep it because they’re involved in a legal proceeding that possibly needs the
            data.</td>

        </tr>
        <tr class="">
          <td data-label="Customer Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d3112e57 ">
            <p>My customer told me that the personal data we have on file is inaccurate.</p>
            <p style="margin-bottom:0;">Because of
              those errors, she wants us to stop processing her data until we’ve verified the data’s
              accuracy.</p>
          </td>

          <td data-label="Actions to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d3112e60 ">
            <ul>
              <li>
                <a href="https://help.salesforce.com/s/articleView?id=mktg.pardot_export_prospects.htm&amp;type=5&amp;language=en_US" target="_blank">Export Prospects</a>
              </li>

              <li>
                <a href="https://help.salesforce.com/s/articleView?id=mktg.pardot_delete_single_prospect.htm&amp;type=5&amp;language=en_US" target="_blank">Delete a Prospect</a>
              </li>

            </ul>
          </td>

          <td data-label="Things to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d3112e63 ">
            <p>Export the prospect’s data to retain it, then archive the prospect in the recycle
              bin.</p>
            <p>Work with your customer to verify the data’s accuracy. Then, get their approval to
              resume processing their data. Remove the prospect from the recycle bin to resume
              processing.</p>
            <p style="margin-bottom:0;">Consider that some activities unarchive the prospect. To prevent
              unarchiving the prospect, permanently delete the record. </p>
          </td>

        </tr>
      </tbody>
    </table>