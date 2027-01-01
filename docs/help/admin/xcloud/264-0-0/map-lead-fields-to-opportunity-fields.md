---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c338a643dfc4bc7aa5726ecae0f3c3afd7022ef36e5022650c16af317fd17756
title: Map Lead Fields to Opportunity Fields for Deal Registration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/map-lead-fields-to-opportunity-fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.map-lead-fields-to-opportunity-fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 37e27ea5de8e371edfe47cd7776572f8b0c462be98e93038ea03bc77900d5d9a
description: When users convert approved deal leads to opportunities, mapped deal data carries forward.
products:
  - Partner Cloud
  - Cross Cloud
release: "264"
---
# Map Lead Fields to Opportunity Fields for Deal Registration

When users convert approved deal leads to opportunities, mapped deal data carries forward.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Partner Cloud with Deal Registration for Partners enabled in Salesforce Go.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d3197e58">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3197e58 ">Create and map lead and opportunity fields</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3197e58 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

This step is optional and applies when your approval process includes lead conversion.

1. Identify lead fields that remain after conversion.
2. Create matching opportunity fields when they do not already exist.
3. In Setup, go to **Object Manager** > **Lead** > **Fields & Relationships**, and click **Map Lead Fields**.
4. On the Opportunity mapping tab, map each custom lead field to its matching opportunity field type.
5. Save the field mapping.

When users convert approved deal leads, mapped values copy to the opportunity record.