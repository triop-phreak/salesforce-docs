---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bb1e7a0360e7f9da2616a51f6eb1851c8c7f2ba9142e1ea2af2f43c5b4899aeb
title: Set Up Generative AI Summaries for Health Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_gen_ai_summaries_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_gen_ai_summaries_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 92810c0f3aa6f7e4ae5e8bba816a50997d1781d8d2e641018e3ee6972eef8d9e
description: To help healthcare users engage each member, patient, or provider with context, turn on the required settings and set up generative AI summaries for Health Cloud.
products:
  - Health
release: "264"
---
# Set Up Generative AI Summaries for Health Cloud

To help healthcare users engage each member, patient, or provider with context, turn on the required settings and set up generative AI summaries for Health Cloud.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d49417e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d49417e64 ">To set up generative AI summaries for Health Cloud:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d49417e64 ">Health Cloud Foundation permission set</td>

          </tr>
        </tbody>
      </table>

To set up generative AI summaries for Health Cloud, complete these prerequisites.

- [Set Up Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_setup.htm&language=en_US).
- From Setup, go to Health Cloud, and turn on Einstein for Health Cloud.

1. From Setup, in the Quick Find box, enter Health Generative AI Setup, and then select **Health Generative AI Setup**.
2. Complete the listed steps.
    
    The guided setup links back to this page for additional details to help you complete certain steps.

- **[Assign Licenses and Permissions for Generative AI Summaries](https://help.salesforce.com/s/articleView?id=ind.hc_admin_gen_ai_summaries_permissions.htm&release=264.0.0&type=5)**  
    To let healthcare users see generative AI summaries on member, patient, and provider records, confirm that your org has the required add-on licenses, then assign the permission set licenses to each healthcare user.
- **[Configure Data Streams for Summary Data Model Objects](https://help.salesforce.com/s/articleView?id=ind.hc_admin_gen_ai_summaries_configure_data_streams.htm&release=264.0.0&type=5)**  
    To bring external data such as claims, prior authorizations, appeals, or grievances into your summaries, turn on Data Cloud and configure data streams that populate the summary Data Model Objects.
- **[Review Generative AI Summary Flows](https://help.salesforce.com/s/articleView?id=ind.hc_admin_gen_ai_summaries_review_flows.htm&release=264.0.0&type=5)**  
    To make sure each persona summary gets the right data, review the flows that gather record and related data for the member, patient, and provider summaries.
- **[Review Summary Context Definitions](https://help.salesforce.com/s/articleView?id=ind.hc_admin_gen_ai_summaries_review_context_definitions.htm&release=264.0.0&type=5)**  
    To support generative AI summaries, confirm the context definitions used by the member, patient, and provider summaries are active.
- **[Create Summary Data Graphs](https://help.salesforce.com/s/articleView?id=ind.hc_admin_gen_ai_summaries_create_data_graphs.htm&release=264.0.0&type=5)**  
    To bring together structured data from your summary Data Model Objects (DMOs), use the Member & Patient Summary and Provider & Facility Summary data graphs from the Generative AI Summary data kit.
- **[Review Summary Prompts](https://help.salesforce.com/s/articleView?id=ind.hc_admin_gen_ai_summaries_review_prompts.htm&release=264.0.0&type=5)**  
    To confirm that each persona summary uses the right instructions, review the prompt templates for the member, patient, provider, and facility provider summaries.
- **[Add the Persona-Based Summary Component to Person Account Pages](https://help.salesforce.com/s/articleView?id=ind.hc_admin_gen_ai_summaries_add_persona_component.htm&release=264.0.0&type=5)**  
    To show generative AI summaries to healthcare users, add the Persona-Based Summary Lightning web component to your Person Account page layouts and map each instance to the flow for that persona.