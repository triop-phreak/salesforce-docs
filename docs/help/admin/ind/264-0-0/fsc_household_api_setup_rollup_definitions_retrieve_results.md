---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5f7330621dd6668b72e46362914c3e66ada6ce813200362418b58611e18200c7
title: Retrieve Aggregated Results for Configured Retrieval Summary Definition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_household_api_setup_rollup_definitions_retrieve_results.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_household_api_setup_rollup_definitions_retrieve_results.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4c96dcff4d5af721b73aad13a194a41623019f23cedbebb8e00c6c80689ddac9
description: Make a GET REST API request to retrieve aggregate records.
products:
  - Financial Services
release: "264"
---
# Retrieve Aggregated Results for Configured Retrieval Summary Definition

Make a GET REST API request to retrieve aggregate records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong>, Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d101837e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d101837e72 ">To configure Household API Setup:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d101837e72 ">
              <p style="margin-bottom:0;">Financial Services Cloud Extensions </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d101837e72 ">To generate a Data Processing Engine definition for record aggregation:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d101837e72 ">Record Aggregation Access</td>

          </tr>
        </tbody>
      </table>

The request includes two parameters:

- The API Definition Name that was configured in the Create a Household API Using Configured Rollup Definitions. In the request, replace <APIDefinitionName> with the API Definition name
- The ID of the Account or Party Relationship Group record. Replace <record ID> with the record ID of the record for which to show record results.

To visualize the aggregated records, send a request to the API. For example: 

/services/data/v61.0/connect/retrieval-summary/runtime/<APIDefinitionName>/<record ID>