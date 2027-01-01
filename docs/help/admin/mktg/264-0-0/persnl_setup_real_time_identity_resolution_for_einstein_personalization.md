---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b14b7f5e70399d80c5aee9af5a4d0eee169a918e7b45fdc017adb324d08aa8e5
title: Real-Time Identity Resolution for Personalization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_setup_real_time_identity_resolution_for_einstein_personalization.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_real_time_identity_resolution_for_einstein_personalization.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9ef3d07c795e54fb74e2ee4c3280e51791ec7d0c2fc226d43d6860a4da9bd354
description: Real-time identity resolution matches information about active users to a unified profile object, consolidating profile data from different sources. Each unified profile contains all unique contact point values from all sources, providing a comprehensive view of each individual. Combining real-time identity resolution and Salesforce Personalization, you can deliver personalized content to individuals using your app or website within milliseconds.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Real-Time Identity Resolution for Personalization

Real-time identity resolution matches information about active users to a unified profile object, consolidating profile data from different sources. Each unified profile contains all unique contact point values from all sources, providing a comprehensive view of each individual. Combining real-time identity resolution and Salesforce Personalization, you can deliver personalized content to individuals using your app or website within milliseconds.

When configuring real-time identity resolution, keep these considerations in mind.

- Before you can use identity resolution, you must map Personalization data lake objects to data model objects.
- For real-time personalization, create a custom match rule to match on party identifiers using these criteria. <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:37.03703703703704%">
            <col style="width:62.962962962962955%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7417e46">Parameter</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7417e48">Value</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d7417e46 ">Object</td>
              <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d7417e48 ">Party Identification</td>
            </tr>
            <tr class="">
              <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d7417e46 ">Field</td>
              <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d7417e48 ">Identification Number</td>
            </tr>
            <tr class="">
              <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d7417e46 ">Match Method</td>
              <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d7417e48 ">Exact</td>
            </tr>
            <tr class="">
              <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d7417e46 ">Match on Blank checkbox</td>
              <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d7417e48 ">Unchecked</td>
            </tr>
            <tr class="">
              <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d7417e46 ">Party Identification Type</td>
              <td data-label="Value" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d7417e48 ">Review data in the fields mapped to Party Identification Type and Party
                Identification Name to determine which values in your data you want to use for
                matching.</td>
            </tr>
            <tr class="">
              <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d7417e46 ">Party Identification Name</td>
            </tr>
            <tr class="">
              <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d7417e46 ">Match Rule Name</td>
              <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d7417e48 ">Provide a unique name, up to 80 characters, for the custom match rule.</td>
            </tr>
          </tbody>
        </table>
- Identity resolution uses the same reconciliation rules in all modes, regardless of whether match rules are scheduled or real time. See [Identity Resolution Reconciliation Rules](https://help.salesforce.com/s/articleView?id=data.c360_a_reconciliation_rules.htm&language=en_US).
- When using real-time matching, identity resolution compares the value provided by the Personalization app to unified profile records in the ruleset’s related real-time data graph.
- When an existing customer is identified, these actions are triggered.
    - Real-time insights based on the unified profile are calculated. Results are saved to the real-time data graph record.
    - Real-time segments based on the unified profile are built. Segmentation is saved to the real-time data graph record.
    - The updated real-time data graph record becomes available to the Personalization app.

#### See Also

- [_Salesforce Help:_ Unify Source Profiles](https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution.htm&language=en_US)
- [_Salesforce Help:_ Identity Resolution Match Rules](https://help.salesforce.com/s/articleView?id=data.c360_a_match_rules.htm&language=en_US)