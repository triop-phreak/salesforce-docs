---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 55a50cd852efde20491bab07e3cf8fa39b99584469ee566e5fc625ce0f48ce7e
title: Regrello Agent in Regrello
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_ai_agent_regrello.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_ai_agent_regrello.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8dceece7b482a9d07f53130140386b4b5e59a3c79cc5e55da782c9807090ca89
description: Use the Regrello Agent to search for information and perform calculations in Regrello.
products:
  - Cross Cloud
release: "264"
---
# Regrello Agent in Regrello

Use the Regrello Agent to search for information and perform calculations in Regrello.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d29059e37">License Required</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d29059e37 ">
            <p>This feature is a workspace that’s external to your Salesforce org and requires
              a Regrello license. </p>
            <p style="margin-bottom:0;">To purchase a Regrello license, contact your Salesforce account
              executive.</p>
          </td>

        </tr>
      </tbody>
    </table>

## When to Use the Regrello Agent

Use for general tasks. The Regrello Agent is a generalist agent that offers capabilities that don't fit neatly into the other specialized agents, such as data source searches, simple calculations, and date arithmetic.

## Capabilities

  
| Capability | Description | Example |
| --- | --- | --- |
| Data source search | Search data sources by column filtering, keyword search, or semantic search. Best for simple logic and smaller result sets. | Find suppliers where `Country = USA` and `NAICS Code = 54151`. |
| Simple calculations | Perform multi-step calculations with +, -, \*, and / operators. | Calculate landed cost with `(Product Cost + Freight + Duties + Insurance + Handling Fees) * Tariff Rate`. |
| Get difference between dates | Calculate the number of days between the two dates. Date only. Timestamps aren't supported. | Calculate duration with `Expected End Date - Start Date`. |
| Calculate a new date based on date plus offset | Add or subtract days from a date. Date only. Timestamps aren't supported. | Calculate renewal date with `Expiration Date - 60 days`. |