---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 010f7121ce7ff3256ac84558e8ba0d9878408b16653c541e06f7bce3156036b8
title: Relate a Case to an Incident with the Service Assistant
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_pco_relate_case_ai.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_pco_relate_case_ai.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 890ad5190e53c000d7d673e040192bad3a0fefc79f96ae8d3d3b7dc28665b559
description: When a case might stem from a known IT incident, review up to three AI-based incident recommendations from the Service Assistant and relate the case to the correct incident. The Service Assistant shows each recommended incident's criticality, status, service-level agreement (SLA), and owner so you can confirm the relationship.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Relate a Case to an Incident with the Service Assistant

When a case might stem from a known IT incident, review up to three AI-based incident recommendations from the Service Assistant and relate the case to the correct incident. The Service Assistant shows each recommended incident's criticality, status, service-level agreement (SLA), and owner so you can confirm the relationship.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Performance</strong> and <strong>Unlimited</strong> Editions with Service Cloud and IT Service.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d118163e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d118163e71 ">To relate a case to an incident with the Service Assistant:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d118163e71 ">IT Fulfiller permission set</td>

          </tr>
        </tbody>
      </table>

In the **Service Assistant** component on the case record, the Service Assistant analyzes the case and recommends up to three active incidents, ranked by relevance. You decide whether a recommendation is correct, so the Service Assistant never relates a case on its own.

1. Open the case that might be related to an active incident.
2. In the **Service Assistant** component, review up to three recommended incidents, including each incident's number, criticality, status, SLA, and owner.
    
    To read the full context for an incident, expand its summary.
3. If one of the recommended incidents is correct, on its recommendation, click **Assign to Incident**.
    
    The case is related to the incident, and the incident's status, SLA, and summary appear on the case. The incident's linked-case count increases.
4. If none of the recommendations is correct, relate the case another way.
    1. To open a new incident that's prefilled from the case, select **Create new incident**.
        
        Field mapping prefills fields from the case. Your admin sets which fields map. See [Configure Field Mappings for IT Services](https://help.salesforce.com/s/articleView?id=service.it_srvcs_field_mapping.htm&release=264.0.0&type=5 "Control how fields are populated and displayed when you create related IT service records.").
    2. To choose an incident yourself, select **See all active incidents** and relate the case from the list.