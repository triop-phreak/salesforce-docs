---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6c9a3ba02e91beb0eeeb89f3533b6955b8006f705a2cbab18947c741e750c715
title: Set Up API Record Aggregation Using Rollup Definitions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_household_api_setup_rollup_definitions_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_household_api_setup_rollup_definitions_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6a342c099177142e12b97a8808e232aa469135d011ed76421bad91bf95635d5a
description: To set up an API record aggregation using a Rollup Definitions, complete these steps.
products:
  - Financial Services
release: "264"
---
# Set Up API Record Aggregation Using Rollup Definitions

To set up an API record aggregation using a Rollup Definitions, complete these steps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d131429e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d131429e69 ">To configure Household API Setup:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d131429e69 ">
              <p style="margin-bottom:0;">Financial Services Cloud Extensions </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d131429e69 ">To generate a Data Processing Engine definition for record aggregation:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d131429e69 ">Record Aggregation Access</td>

          </tr>
        </tbody>
      </table>

To set up a rollup definition, complete the steps.

1. Editions and Permissions for Rollup Definitions.
2. Assign Permission Sets for Rollup Definitions.
3. Assign Object Permissions for Rollup Definitions.
4. Create a Record Rollup Definition and Sync the Definition Details.
5. Run Rollup Definitions Periodically by using Scheduled-Triggered Flows.