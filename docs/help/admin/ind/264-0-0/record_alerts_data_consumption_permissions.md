---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d1285e08a092633d86bf56fe67849b859db56fa00785bd041fa43bd5d905c535
title: Confirm Permissions and User Access
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/record_alerts_data_consumption_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.record_alerts_data_consumption_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9a4360a4c18eb6309bb6f317f6bdb88b19521d3e7e256e3a5ca7f7a52f08015d
description: Confirm that the Data Consumption Framework for Record Alerts permission is turned on and provide access to your users.
products:
  - Manufacturing
release: "264"
---
# Confirm Permissions and User Access

Confirm that the Data Consumption Framework for Record Alerts permission is turned on and provide access to your users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d726e40">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d726e40 ">To use Data Consumption Framework for Record Alerts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d726e40 ">
              <p>IndustriesIntegrationFwk</p>
              <p>AND</p>
              <p style="margin-bottom:0;">IndustriesServiceExcellenceAddOn</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Confirm with your Salesforce Account Manager that IndustriesIntegrationFwk and IndustriesServiceExcellenceAddOn are turned on in Salesforce.
2. For the Service type integration, set user access on Integration Provider Definitions to Read.