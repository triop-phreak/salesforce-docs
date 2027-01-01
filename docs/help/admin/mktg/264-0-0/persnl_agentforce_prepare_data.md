---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7380da0e8e6f2e928e18e637dfca398a935946a252865b4994b532ec6685966a
title: Prepare Data for Your Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_agentforce_prepare_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_agentforce_prepare_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 92f8b6d40f26e5040aa1b785e1e4f2379a1dd52ebd9d505889d2f631a3f5d98e
description: Establish the single source of truth for agent-powered experiences by consolidating business-critical data into Salesforce Data 360 DMOs or data libraries. Data 360 transforms disparate information from multiple source systems into standardized, enriched data models with consistent field mappings, hierarchical relationships, and real-time sync. This consolidated repository eliminates data silos and provides the structured foundation needed for AI-powered experiences.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Prepare Data for Your Agent

Establish the single source of truth for agent-powered experiences by consolidating business-critical data into Salesforce Data 360 DMOs or data libraries. Data 360 transforms disparate information from multiple source systems into standardized, enriched data models with consistent field mappings, hierarchical relationships, and real-time sync. This consolidated repository eliminates data silos and provides the structured foundation needed for AI-powered experiences.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d34672e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34672e38 ">To set up a web or mobile app connection:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34672e38 ">Data Cloud Architect</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34672e38 ">To create a search index configuration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34672e38 ">Data Cloud Architect</td>

          </tr>
        </tbody>
      </table>

Before you begin,

- Enable Data 360 in your Salesforce org.
- Identify the DMOs or data libraries that align with your agent's purpose (for example, customer profiles, product catalogs, or knowledge articles).

1. Use a connector to ingest data from your website into Data 360.
    
    See [Connect a Website or Mobile App to Data 360](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-mobile-web-connection.html).
2. Create a search index.
    
    Search indexes enable Agentforce agents to perform fast, intelligent retrieval of unified data from DMOs.
    
    See [Create a Search Index Configuration with Easy Setup](https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_easy_setup_search_index.htm&type=5&language=en_US).

#### See Also

- [_Salesforce Help:_ Web and Mobile App Connector](https://help.salesforce.com/s/articleView?id=data.c360_a_web_mobile_app_connector.htm&language=en_US)