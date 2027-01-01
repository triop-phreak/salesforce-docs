---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fed8bfd8bf8a6949fef79be9afa88dc4181caed336c63bdd37ef7dbb3841b013
title: Restrict Data Processing for Education Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/restriction_of_processing_edu.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.restriction_of_processing_edu.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0614963883a54a990b6db79d29d6cae2db111594894fa560f408a28145a26fd0
description: When situations require you to do so, you can prevent the processing of your constituents’ data.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Restrict Data Processing for Education Cloud

When situations require you to do so, you can prevent the processing of your constituents’ data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Performance</strong>, <strong>Enterprise</strong>, <strong>Unlimited Editions</strong>, and <strong>Developer</strong></td></tr></tbody></table>

Among the laws that apply to many institutions collecting and processing their constituents' data are:

- General Data Protection Regulation (GDPR), European Union
- Family Educational Rights and Privacy Act (FERPA), United States
- Federal Rules of Civil Procedure, United States
- California Consumer Privacy Act (CCPA), United States

If you encounter situations that require you to restrict data processing for any of your constituents, review these common requests and the procedures related to them.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29939e86">Common Customer Request</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29939e89">Actions to Consider</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29939e92">Things to Consider</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Common Customer Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d29939e86 ">A student has reported that the personal data you have on file for them is
            inaccurate. Because of those errors, they want you to stop processing their data until
            you’ve verified the data’s accuracy. </td>

          <td data-label="Actions to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d29939e89 ">
            <p>
              <a href="https://developer.salesforce.com/docs/atlas.en-us.dataLoader.meta/dataLoader/exporting_data.htm" target="_blank">Export Data</a>
            </p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/articleView?id=xcloud.basics_deleting_records.htm&amp;type=5&amp;language=en_US" target="_blank">Delete
                Records</a>
            </p>
          </td>

          <td data-label="Things to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d29939e92 ">
            <p>Export the student’s data to retain it. Then, delete the data from
              Salesforce.</p>
            <p>Work with the person to verify the data’s accuracy. Then, get their
              approval to resume processing their data.</p>
            <p style="margin-bottom:0;">Also, if the student has a user
              account in your student portal flag the individual as HasOptedOutProcessing via SOAP
              API.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Common Customer Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d29939e86 ">A student has been suspended. The student asked that you keep their data because
            they’re involved in a legal proceeding that might require the data but the student
            does not want you to process the data. </td>

          <td data-label="Actions to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d29939e89 ">
            <p>
              <a href="https://developer.salesforce.com/docs/atlas.en-us.dataLoader.meta/dataLoader/exporting_data.htm" target="_blank">Export Data</a>
            </p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/articleView?id=xcloud.basics_deleting_records.htm&amp;type=5&amp;language=en_US" target="_blank">Delete
                Records</a>
            </p>
          </td>

          <td data-label="Things to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d29939e92 ">Export the student’s data to retain it. Then, delete their data from Salesforce.
          </td>

        </tr>
      </tbody>
    </table>