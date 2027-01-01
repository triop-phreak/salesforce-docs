---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a812dfdaf348badde3e3b219e27a8a726629e49365fa24a621514f49a6e057d6
title: Retrieve Aggregated Results for HouseholdAPIForWealthManagement Retrieval Summary Definition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_household_api_setup_retrieve_results.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_household_api_setup_retrieve_results.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5f7427ac3cc0ab6e669d7c6fb98316309b124188ce5eff3a454049c0e31fa65a
description: Make a GET REST API request to retrieve aggregate records.
products:
  - Financial Services
release: "264"
---
# Retrieve Aggregated Results for HouseholdAPIForWealthManagement Retrieval Summary Definition

Make a GET REST API request to retrieve aggregate records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d320406e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d320406e72 ">To configure Household API Setup:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d320406e72 ">
              <p style="margin-bottom:0;">Financial Services Cloud Extensions </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d320406e72 ">To generate a Data Processing Engine definition for record aggregation:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d320406e72 ">Record Aggregation Access</td>

          </tr>
        </tbody>
      </table>

To get real time household financial data for financial accounts, financial holdings, assets and liabilities, and members of a household, use the fetchRealTime flag on your Household API setup.

The request includes two parameters. 

- Parameter 1: Name of the configured API.
- Parameter 2: ID of the Account or Party Relationship Group record. Replace <record ID> with your record ID. The record ID represents the record for whom you want to see record results.

To visualize the aggregated records in your third-party financial planning tool, send this request to the API. For example:

/services/data/v61.0/connect/retrieval-summary/runtime/HouseholdAPIForWealthManagement/<record ID>