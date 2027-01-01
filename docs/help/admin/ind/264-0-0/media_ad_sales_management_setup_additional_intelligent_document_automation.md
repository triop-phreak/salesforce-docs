---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b9d45a90c5567f18cbb124984f4f9557ecd3620e4a90f87c9e0aea9f572729a8
title: Intelligent Document Automation for Your Advertising Sales Business
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_setup_additional_intelligent_document_automation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_additional_intelligent_document_automation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4846565a98ce7f143a2ef9836014f7e2ff0bfe9aa20f83d3bbc991aeb870c189
description: Admins can set up Intelligent Document Automation to automate the process of extracting information from PDFs and images that advertisers and agencies share as part of request for proposals (RFPs) and create Opportunity and Ad Opportunity records for advertisement campaigns. After admins set up Intelligent Document Automation, sales reps can upload RFP documents they receive from advertisers and agencies, and the automation takes care of creating advertisement campaign records.
release: "264"
---
# Intelligent Document Automation for Your Advertising Sales Business

Admins can set up Intelligent Document Automation to automate the process of extracting information from PDFs and images that advertisers and agencies share as part of request for proposals (RFPs) and create Opportunity and Ad Opportunity records for advertisement campaigns. After admins set up Intelligent Document Automation, sales reps can upload RFP documents they receive from advertisers and agencies, and the automation takes care of creating advertisement campaign records.

## Learn about Intelligent Documentation Automation

Use these resources to familiarize yourself with how to set up Intelligent Documentation Automation to create advertisement campaign records from PDFs and images:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41296e38">Resource</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41296e41">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d41296e38 "><a href="https://help.salesforce.com/s/articleView?id=ind.admin_document_automation.htm&amp;language=en_US" target="_blank">Set Up Document Automation</a></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41296e41 ">
              <p>Learn how you can:</p>
              <ul>
                <li>Set up document types</li>

                <li>Enable an API to extract data from documents</li>

                <li>Provide sales reps to upload documents for advertisement campaigns</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d41296e38 ">
              <p><a href="https://help.salesforce.com/s/articleView?id=ind.document_automation_upload.htm&amp;language=en_US" target="_blank">Upload a Document</a></p>
              <p>AND</p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ind.document_automation_transform.htm&amp;language=en_US" target="_blank">Use Data from a Document</a></p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41296e41 ">Learn how sales reps can upload documents and extract information from them.</td>

          </tr>
        </tbody>
      </table>

## Common Information to Extract from RFP Documents

Here are some of the key RFP details that you can extract from documents and add to advertisement campaign records:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41296e112">Information to Extract</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41296e115">Target Advertisement Campaign Object and Field</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Information to Extract" class="slds-cell-wrap" style="vertical-align:top;" headers="d41296e112 ">Name of the advertisement campaign, the advertiser or agency that shared the RFP, and
              the campaign budget</td>

            <td data-label="Target Advertisement Campaign Object and Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d41296e115 ">
              <p>These fields in the Opportunity object:</p>
              <ul>
                <li>Opportunity Name</li>

                <li>Account Name</li>

                <li>Amount</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Information to Extract" class="slds-cell-wrap" style="vertical-align:top;" headers="d41296e112 ">Deal type, media type, strategy, and duration of the advertisement campaign</td>

            <td data-label="Target Advertisement Campaign Object and Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d41296e115 ">
              <p>These fields in the Ad Opportunity object:</p>
              <ul>
                <li>Deal Type</li>

                <li>Media Type</li>

                <li>Campaign Strategy</li>

                <li>Campaign Start Date</li>

                <li>Campaign End Date</li>

                <li>Opportunity</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>