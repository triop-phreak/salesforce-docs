---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 61a65f65761b2c21135b885c0f736eb87ab53af20a33b06400f534103b699a4a
title: Create a Data Library
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/data_library_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.data_library_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8b5391231b6ab89533745e9d49448b5e13cf5528caebe7ec987e8d715457c05f
description: Create a data library and give it a unique name.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Create a Data Library

Create a data library and give it a unique name.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Einstein for Platform or Einstein or Agentforce for Sales or Service add-on, or Agentforce Foundations</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d140890e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d140890e69 ">To set up Agentforce Data Libraries:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d140890e69 "><a href="https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&amp;type=5&amp;language=en_US" target="_blank">Data Cloud admin </a> AND <a href="https://help.salesforce.com/s/articleView?id=platform.admin_userperms.htm&amp;type=5&amp;language=en_US" target="_blank">System Administrator</a> permissions.</td>

          </tr>
        </tbody>
      </table>

To use Agentforce Data Libraries, you must have Data 360 [set up](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&language=en_US&type=5). Data libraries consume Data 360 credits.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_important.png)

Important Web search isn't supported for new data libraries. To search the web in your agents, use the [Search the Web standard action](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_search_the_web.htm&type=5&language=en_US). To search the web in your prompt templates, use the [web retriever in Prompt Builder](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_retriever_web.htm&type=5&language=en_US).

1. To create a data library, go to Agentforce Data Library in setup. Click **New Library**.
2. Enter a library name, and the API name is automatically populated. Enter a description that tells your agent when to use this data library.
    
    ![New data library with the data space, name, api name and description filled.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/data_library/data_library_create.png)
3. Click **Save**.