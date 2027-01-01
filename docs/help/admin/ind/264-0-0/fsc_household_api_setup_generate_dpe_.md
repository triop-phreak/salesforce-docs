---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eeb7760caa200d38524d46210f5718a734facdced142a4951e315a4f05a67068
title: Generate the Data Processing Engine Definition for Record Aggregation Using Household API for Wealth Management Unmanaged Package
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_household_api_setup_generate_dpe_.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_household_api_setup_generate_dpe_.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 70ec4d55ad7bc79a5e572681d598e7b2fc2eb438b63ae15c74901780772823dc
description: Make a REST API request to generate the Data Processing Engine definition that aggregates the records.
products:
  - Financial Services
release: "264"
---
# Generate the Data Processing Engine Definition for Record Aggregation Using Household API for Wealth Management Unmanaged Package

Make a REST API request to generate the Data Processing Engine definition that aggregates the records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d330918e70">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d330918e70 ">To configure Household API Setup:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d330918e70 ">
              <p style="margin-bottom:0;">Financial Services Cloud Extensions </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d330918e70 ">To generate a Data Processing Engine definition for record aggregation:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d330918e70 ">Record Aggregation Access</td>

          </tr>
        </tbody>
      </table>

[Generate a Data Processing Engine (DPE)](https://developer.salesforce.com/docs/atlas.en-us.psc_api.meta/psc_api/connect_resources_dpe_generation.htm) definition for the record aggregation definitions that you have configured.

After the request succeeds, you receive a response in this format.

```
{
  "code": "200",
  "dpeIds": [
    "alphanumeric-ID"
  ],
  "isSuccess": true,
  "message": "DPE Generated Successfully"
}
```

The dpeId is the ID of the Data Processing Engine definition. Note this ID so that you can run the DPE definition to aggregate records.

The DPE definition is generated subject to the Data Processing Engine limits.