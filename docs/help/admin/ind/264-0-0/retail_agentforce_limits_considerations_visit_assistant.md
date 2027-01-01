---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 210cb88dec426cb24597a5703bb9bf30daa4c14bed02b2ea9e6ed2a1b65af121
title: Limits and Considerations for Retail Execution Visit Assistant
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_agentforce_limits_considerations_visit_assistant.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_agentforce_limits_considerations_visit_assistant.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c7685f8551c079b3616e18c105e38353d7a4e35990d5472b99cabaa3e4da0a96
description: Understand the data volume limits and security considerations while using the Retail Execution Visit Assistant. Salesforce enforces these limits to ensure optimal performance when retrieving and processing data.
products:
  - Consumer Goods
release: "264"
---
# Limits and Considerations for Retail Execution Visit Assistant

Understand the data volume limits and security considerations while using the Retail Execution Visit Assistant. Salesforce enforces these limits to ensure optimal performance when retrieving and processing data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience </p>
            <p style="margin-bottom:0;">Available in: <strong>Agentforce 1</strong>, <strong>Einstein 1</strong>, <strong>Enterprise</strong>, and
              <strong>Unlimited</strong> editions with Consumer Goods
              Cloud Retail Execution and Agentforce for Consumer Goods Cloud add-on
              licenses.
            </p>
          </td>

        </tr>
      </tbody>
    </table>

## Data Volume and Processing Limits

If a data request exceeds system thresholds—typically due to querying information such as orders, visits, customer tasks, or visit jobs over an excessively long timeframe—the assistant doesn’t process the full request.

Data processing is governed by these constraints:

- [Apex Governor Limits](https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_apexgov.htm): The assistant operates within standard Salesforce execution limits (such as SOQL record counts and heap size) when retrieving data.
- [Agents Limits](https://help.salesforce.com/s/articleView?id=ai.copilot_considerations.htm&language=en_US): Large volumes of data can exceed the Large Language Model’s (LLM) context window or token capacity.

Outcome of Exceeding Limits:

If your query targets a volume of data that exceeds these limits, the assistant handles them in one of these two ways:

- Returns an error message indicating that the request can’t be completed.
- Provides insights based only on data up to the limit, which can result in a partial view of the requested information.

## Data Security and Access

The agent enforces your existing Salesforce data security rules, ensuring users access only the data they’re permitted to view.

- Object-level (OLS) and Field-Level Security (FLS): Users must have the correct permissions for objects and fields to view the Retail Execution data the assistant uses.
- Record Sharing Access: Users must have the correct record-level sharing access to view retrieved data.
- Sales Organization Access Control: The agent retrieves and displays data only if the user's assigned sales organization matches the account's assigned sales organization.