---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ec6650d82d81807321bb5f4ceb39b5a32e7f11011556da0dc66b1ce415b52ad
title: Enable Einstein Features for IT Services
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_einstein_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_einstein_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 109b5c0fb9d010ad62bf3a314a8b2525e415d534da18736f40788feaebf05db7
description: Configure Einstein and Data Cloud to automatically route records, prefill record details, and draft knowledge articles. Set up configuration management database (CMDB) to identify affected configuration items (CIs).
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Enable Einstein Features for IT Services

Configure Einstein and Data Cloud to automatically route records, prefill record details, and draft knowledge articles. Set up configuration management database (CMDB) to identify affected configuration items (CIs).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d135009e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d135009e70 ">To set up Einstein for IT Service:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d135009e70 ">View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

Make sure to [Enable Einstein](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5&language=en_US) and [Set Up Data 360 for Einstein](https://help.salesforce.com/s/articleView?id=data.c360_a_create_segment_einstein_setup.htm&type=5&language=en_US).

1. To automatically assign incidents with Einstein:
    1. From the Setup menu, go to **Salesforce Go** > **Features**.
    2. In the Features list, click **Keep Going** on the Incident Management card.
    3. In the Incident Management page, turn on Let Einstein Assign Incidents.
2. To automatically create problem records with Einstein:
    1. From the Setup menu, go to **Salesforce Go** > **Features**.
    2. In the Features list, click **Keep Going** on the Problem Management card.
    3. Click **Review** on the Turn On Problem Management card.
    4. Turn on Create Problems with Einstein.
3. To automatically draft knowledge articles for your incidents, problems, and change requests with Einstein:
    
    When you turn on Einstein Knowledge Creation for IT Service, two prompt templates, Create Knowledge Articles from Problem and Create Knowledge Articles from Incident, are deployed automatically.
    
    1. From Salesforce Go page, go to the Features tab and search for Einstein Knowledge Creation for IT Service.
    2. On Einstein Knowledge Creation for IT Service, click **Set Up** .
    3. Click **Get Started**.
    4. Click **Turn On**.
        
        This action turns on Einstein Generative AI and deploys the prebuilt prompt templates automatically.
    5. To allow service reps to draft articles in multiple languages, [enable them in knowledge settings](https://help.salesforce.com/s/articleView?id=service.knowledge_setup_multilingual.htm&type=5&language=en_US).
        
        Knowledge creation supports English, Dutch, French, Italian, German, Japanese, Portuguese (Brazil), Spanish (Mexico), Spanish (Spain) and Swedish.
4. To automatically assign problems with Einstein:
    
    1. From Setup, in Quick Find box, enter Problem Management, and then select **Problem Management**.
    2. Turn on **Assign Problems with Einstein**.
    
    Use Einstein to route problems to the appropriate queue based on problem details and similar records.
5. To automatically create change requests from problems or incidents with Einstein:
    1. From Setup, in Quick Find box, enter Change Management, and then select **Change Management**.
    2. Turn on **Create Change Requests with Einstein**.
        
        Use Einstein to create change requests from problems or incidents to automatically complete fields using source and related record data.
6. To identify affected configuration items (CIs) for incident, problem, and change request with Einstein:
    
    Before you begin, ensure that the affected CIs, and impacted CIs related list components are added to the incident, problem, and change request page layout.
    
    1. [Enable Agentforce](https://help.salesforce.com/s/articleView?id=ai.agent_setup_enable.htm&type=5&language=en_US).
    2. Set up [Configuration Management Database (CMDB)](https://help.salesforce.com/s/articleView?id=service.it_srvcs_cmdb_salesforcego.htm&type=5&language=en_US).
    3. [Create a search index](https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_create_index_config_data_kit.htm&type=5&language=en_US).