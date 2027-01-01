---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fd0afd3368bc4a6fba202bf7695006bbb40dec79527f0989d70532353065f77a
title: Configure Prerequisites for External Storage Search Skills
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/aps_external_storage_search_prereq_skills.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.aps_external_storage_search_prereq_skills.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9354644910171d2730f7e2fe71abe51b71e95f8d6beddc24d2ccacf7c578bf43
description: Before you set up the agent to assist with the search, verify that your Salesforce org meets the requirements and that external storage is configured.
products:
  - Public Sector
release: "264"
---
# Configure Prerequisites for External Storage Search Skills

Before you set up the agent to assist with the search, verify that your Salesforce org meets the requirements and that external storage is configured.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d31536e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31536e60 ">To assign permission sets and permission set groups:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31536e60 ">
              <p>Assign Permission Sets
              </p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Configure External Storage Search.
    
    See [Set Up Semantic Search](https://help.salesforce.com/s/articleView?id=ind.aps_external_storage_search_setup.htm&release=264.0.0&type=5 "Configure AWS services, connect them to your Salesforce org, and add semantic search to record pages and Agentforce agents.").
2. Assign these permission sets to the administrator who configures the agent:
    - Access Agentforce Default Agent
    - Public Sector Access
3. Assign this permission set to the org users, such as investigators, caseworkers, or anyone who works with the agent:
    
    Agentforce for Public Sector
4. Assign this permission set to the employees, platform users, who work with the agent in an Experience Cloud site:
    
    Agentforce for Public Sector for Employee Community

#### See Also

- [Set Up an External Storage Search Agent](https://help.salesforce.com/s/articleView?id=ind.aps_set_up_external_storage_search_agent.htm&release=264.0.0&type=5 "Enable users, such as investigators, caseworkers, and employees to quickly find files stored in Amazon S3 using natural language. Set up an agent to streamline file searches and provide instant access to PDFs, images, audio, and video associated with records.")
- [Set Up an External Storage Search Agent for Experience Cloud Site Users](https://help.salesforce.com/s/articleView?id=ind.aps_external_storage_search_agent_experience_cloud.htm&release=264.0.0&type=5 "Enable Experience Cloud site users to quickly search and retrieve information from Amazon S3 files.")
- [Set Up an External Storage Search Agent for Employees](https://help.salesforce.com/s/articleView?id=ind.aps_external_storage_search_agent_employees.htm&release=264.0.0&type=5 "Enable employees to quickly search and retrieve information from Amazon S3 files.")

## Enable External Storage Search Skills

1. From Setup, in the Quick Find box, enter Einstein Generative AI Settings, and then select **Einstein Generative AI Settings**.
2. Turn on **External Storage Search Skills**.