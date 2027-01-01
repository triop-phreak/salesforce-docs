---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3556bd1a7066bd67f090c9d28e4f391eb10d626d1a1a37377bcbe2b3c3736ef1
title: Grounding Service Assistant with Knowledge (Optional)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/sp_knowled_topics.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.sp_knowled_topics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7f03cc44792744d7497783ba86df2aa3fae73a3a36bd309ec9b6493e7ef52be3
description: Use Agentforce Data Libraries to ground Service Assistant in your knowledge.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Grounding Service Assistant with Knowledge (Optional)

Use Agentforce Data Libraries to ground Service Assistant in your knowledge.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.messaging_editions.htm&amp;type=5&amp;language=en_US" target="_blank">View supported editions.</a></td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <a name="sp_knowled_topics__image_scz_pgf_5cc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="sp_knowled_topics__image_scz_pgf_5cc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span> This article applies to:
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Service Assistant for Case, Messaging, and Voice.</td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_note.png)

Note This section contains reference guidance for knowledge grounding. Setup and testing guidance is provided in [Set Up Knowledge Grounding (Optional)](https://help.salesforce.com/s/articleView?id=service.sp_ka_setup.htm&release=264.0.0&type=5 "Ground service plans in your knowledge base with Agentforce Data Libraries."). Additional testing and troubleshooting guidance is provided in [Troubleshoot Knowledge](https://help.salesforce.com/s/articleView?id=service.sp_test_knowledge.htm&type=5&language=en_US).

Agentforce Data Libraries index your knowledge base into chunks and use a data retriever to find the most relevant information in your articles to include as steps in the plan. This section details how the feature works in Service Assistant and provides our recommended best practices. For more general information on Agentforce Data Libraries and the exact details on how they work, see [What Are Data Libraries?](https://help.salesforce.com/s/articleView?id=ai.data_library_concept.htm&type=5&language=en_US).

- [How Data Libraries Enhance Service Plans](https://help.salesforce.com/s/articleView?id=service.sp_knowled_topics.htm&release=264.0.0&type=5)
- [Knowledge Plan Processing](https://help.salesforce.com/s/articleView?id=service.sp_knowled_topics.htm&release=264.0.0&type=5)
- [Example Service Plan with Knowledge Content](https://help.salesforce.com/s/articleView?id=service.sp_knowled_topics.htm&release=264.0.0&type=5)
- [Knowledge Citations Reference](https://help.salesforce.com/s/articleView?id=service.sp_knowled_topics.htm&release=264.0.0&type=5)

## How Data Libraries Enhance Service Plans

In Service Assistant, data libraries save you time and effort in setting up subagents and instructions by automatically augmenting them with your knowledge content. This improves the accuracy and effectiveness of a service plan.

For example, when a "Returns" subagent is assigned to a "Return Request" case, Agentforce Data Libraries can add to the subagent's instructions by automatically sorting through your knowledge base and identifying relevant information that can help resolve the case. Service Assistant then filters these sources to determine what's most relevant for the case and adds that content as steps in the plan.

Specifically, Service Assistant retrieves the 10 most relevant chunks of information related to the case from your knowledge base. It uses the chunks with the highest similarity scores as steps in the plan.

Keep in mind that the exact wording of your articles isn't included in the plan. Instead, Service Assistant summarizes the information to provide clear and succinct resolution guidance. This means that not all information in your articles is always added to a plan, including procedural steps. Procedural steps can be summarized and combined in a single step.

When you have Show Sources enabled in your data library, all service plan steps that are created from your knowledge articles are cited at the end of the step and in a Sources section. Where the Sources section appears depends on the plan type. See [Example Service Plan with Knowledge Content](https://help.salesforce.com/s/articleView?id=service.sp_knowled_topics.htm&release=264.0.0&type=5).

Grounding Service Assistant in your knowledge base with Agentforce Data Libraries requires specific permissions for the Service Assistant admin, the ServicePlanner User (the agent user), and service reps. These permissions are listed in [Permissions and Licensing for Service Assistant](https://help.salesforce.com/s/articleView?id=service.sp_permissions.htm&language=en_US&type=5) and [Best Practices for Grounding Service Assistant in Knowledge](https://help.salesforce.com/s/articleView?id=service.sp_knowledge_practices.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_note.png)

Note Grounding Service Assistant in your knowledge base using Unified Knowledge or Enterprise Knowledge isn't supported. Only Salesforce Knowledge is supported.

## Knowledge Plan Processing

Data libraries and subagents work together in Service Assistant. Subagents help categorize cases, while instructions serve as the foundation for the service plan. By adding knowledge articles to this foundation, Service Assistant expands on your instructions to provide plans that are accurate and aligned with your company's policies. This lets you keep your subagents concise, rather than writing highly detailed instructions as shown in [Grounding with Subagents](https://help.salesforce.com/s/articleView?id=service.sp_knowledge_topic_information.htm&language=en_US).

To see how subagents and data libraries work together in Service Assistant, consider a "Return Request" case. In this scenario, the case has a "Return" subagent assigned. Here's how the process works.

1. Service Assistant reviews the case details and your Service AI grounding configuration to determine the relevant subagents, instructions, and knowledge information for the case.
2. A subagent is selected to categorize the case, and instructions are assigned to form the initial steps of a service plan.
    
    In the example, notice how the instruction states what to do but lacks information about the return time frame. This is where your knowledge articles fill in the gap.
3. With your data library, Service Assistant retrieves and filters knowledge articles to find the most relevant ones that match the case details, assigned subagent, and instructions.
4. Service Assistant determines what information in the source articles is best suited to include in the service plan.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d97147e198">(1) Case Details</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d97147e201">(2) SUBAGENT AND INSTRUCTION</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d97147e204">(3) REFERENCED KNOWLEDGE INFORMATION</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d97147e207">(4) Example Plan Steps</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="(1) Case Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d97147e198 ">The customer states they want to return a pair of shoes and provides the order
              number. </td>

            <td data-label="(2) SUBAGENT AND INSTRUCTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d97147e201 ">
              <p>Subagent: Return Management </p>
              <p style="margin-bottom:0;">Instruction: Confirm the product adheres to the return time frame based on item
                type.</p>
            </td>

            <td data-label="(3) REFERENCED KNOWLEDGE INFORMATION" class="slds-cell-wrap" style="vertical-align:top;" headers="d97147e204 ">
              <p>Source: <samp class="parmname">Handling Return Requests</samp></p>
              <p>Return time frame is based on the product type.</p><a name="sp_knowled_topics__ul_e5m_dlv_p2c"><!-- --></a>
              <ul id="sp_knowled_topics__ul_e5m_dlv_p2c">
                <li>Accessories have a 10-day return period from the date of purchase.</li>

                <li>Shoes have a 14-day return period from the date of purchase.</li>

                <li>Sale items have a 2-day return period from the date of purchase.</li>

              </ul>
              <p>Review and validate the purchase record.</p>
              <ul>
                <li>If the customer provides the full Return Number, then you search the return in
                  the Returns Management System (RMS) using the return number and return
                  date.</li>

                <li>If the customer provides the order number, then you search the return in the
                  Order Management System (OMS) using the order number and date.</li>

                <li>If the customer provides only the customer name, then you search the return in
                  Salesforce using the customer name and return date.</li>

              </ul>
            </td>

            <td data-label="(4) Example Plan Steps" class="slds-cell-wrap" style="vertical-align:top;" headers="d97147e207 "><a name="sp_knowled_topics__ul_n1h_zkv_p2c"><!-- --></a>
              <ul id="sp_knowled_topics__ul_n1h_zkv_p2c">
                <li>Greet the customer and confirm the order or return number for the shoes. If
                  the return number is not available, request alternative identifiers such as the
                  order ID or email.</li>

                <li>Confirm that the return request falls within the 14-day return period for
                  shoes. Communicate the eligibility status to the user.</li>

                <li>Ensure the shoes are unworn, undamaged, and returned with original packaging
                  and tags. Items failing inspection should be rejected.</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Example Service Plan with Knowledge Content

Here's a sample plan that shows how subagent instructions and knowledge articles work together. The subagent instructions give the general steps to follow and don't have to be detailed. Service Assistant uses knowledge articles to fill in the gaps with specifics, such as exact policies and procedures.

This example uses a guidance plan because it shows how instructions and knowledge work together to form the steps. A dynamic plan combines instructions and knowledge the same way, but shows one step at a time as the case or messaging session progresses.

Steps created from knowledge articles contain citations at the end of the step in the form of \[1\]. This applies to both guidance and dynamic plans. Steps that aren't cited are created from subagent instructions. In a guidance plan, the component lists all articles used to create the plan steps in a single Sources section at the bottom of the component. In this example, all cited steps are from the Handling Returns knowledge article.

![A guidance plan with a single Sources section at the bottom of the component.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_topics_ka3.png)

In a dynamic plan, each step has its own Sources section, so the same article can appear under a different citation number from one step to the next.

![A dynamic plan with a separate Sources section under each step.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_dp_citations.png)

## Knowledge Citations Reference

From the example service plan, here are details about service plan steps created from knowledge articles.

**General Considerations**

- Service Assistant supports all Agentforce Data Library types. These guidelines cover the Knowledge data type.
- To show citations, enable **Show Sources** in your data library. See [Set Up Knowledge Grounding](https://help.salesforce.com/s/articleView?id=service.sp_ka_setup.htm&language=en_US&type=5). The Sources section shows in a service plan based on whether Show Sources is enabled when the service plan is generated, not when you view it. If Show Sources isn't enabled during plan generation, the Sources section doesn't appear even if you later enable Show Sources. If you have existing service plans before Show Sources is enabled, the Sources sections won't show.
- When using knowledge grounding, you create only a few instructions that serve as a general framework that describes the overall workflow. See [Subagent Strategy for Service Assistant](https://help.salesforce.com/s/articleView?id=service.sp_topics_strategy.htm&release=264.0.0&type=5 "Learn how to strategize the implementation of your Service Assistant subagents for optimal granularity and knowledge grounding.").
- Not all steps and information found in the article are always included in the service plan. The detail and amount of information included in the plan depend on the amount and relevance of the case data.
- Service Assistant summarizes the information in your knowledge articles, including ordered procedures. Procedural information can be summarized and combined in a single step.

**Knowledge and Citations Permissions**

- The ServicePlanner User (the agent user) and service reps require custom permissions to view service plan steps created from knowledge articles and the citations listed in the Sources section of the component. The specific permission settings are outlined in [Best Practices for Grounding Service Assistant in Knowledge](https://help.salesforce.com/s/articleView?id=service.sp_knowledge_practices.htm&language=en_US&type=5).
- The ServicePlanner User requires the Agent Knowledge Access custom permission set to access your knowledge articles and include the information in a service plan.
- Service reps require the Service Rep Knowledge Access custom permission set to view knowledge content in service plan steps and in the Sources section. We recommend that you set Read, View All Records, and View All Fields permissions in the custom permission set, but you can adjust this configuration to match your organization's security standards.
- Service plan generation relies on the ServicePlanner User's permissions. See [Service Assistant Grounding Data Access](https://help.salesforce.com/s/articleView?id=service.sp_ground_data.htm&release=264.0.0&type=5 "Service plans are generated using the permissions of the ServicePlanner User (the agent user), which has a broader scope of grounding source data access to provide the most comprehensive service plans. This access supersedes any individual field-level security or sharing rules for service reps. The information in this section describes how the ServicePlanner User's permissions govern data access for each grounding source. We recommend configuring the ServicePlanner User's permissions to align with the data access and sharing rules required for your service reps."). Because the ServicePlanner User has access to all knowledge content through the Agent Knowledge Access custom permission set, the plan can include knowledge articles that aren't accessible to service reps. This happens when reps lack the recommended Read, View All Records, and View All Fields permissions in the Service Rep Knowledge Access custom permission set. When the ServicePlanner User has access to an article that the service rep doesn't:
    - The plan steps are still grounded in the knowledge article content.
    - The step-level citations and Sources section citations aren't included in the drafted plan to respect access rules for the service rep.

**Citation Display and Navigation**

- Each step created from a knowledge article is cited with a number at the end of the step in the form of \[1\]. The citation contains a hyperlink to the corresponding entry in the Sources section that lists the name of the knowledge article. For guidance plans, all citations are listed in a single Sources section at the bottom of the component. For dynamic plans, each step has its own Sources section. For more details, see [Best Practices for Grounding Service Assistant in Knowledge](https://help.salesforce.com/s/articleView?id=service.sp_knowledge_practices.htm&type=5&language=en_US).
- The list of sources displays the name of the knowledge article used to create the plan steps.
- Each entry in the Sources section contains a link to the article used to create the step. In the example, the listed source links to the article that created the steps: Handling Returns.
- When a knowledge article is used to create multiple steps in a guidance plan, the article is cited in all steps with the same citation number. In dynamic plans, each step has its own Sources section, so the same article can appear under a different citation number from one step to the next.
- A step can be created from both a subagent and a knowledge article, as shown in the first step under Resolve the Case. The first part of the sentence comes from the subagent; the last part comes from the Handling Returns knowledge article.
- A step can be created from multiple knowledge articles. This is indicated when you see two or more citations at the end of a step, like \[1\]\[2\].

**Knowledge and Citations Considerations**

- For guidance plans, if a knowledge article cited in a service plan is deleted after the plan is drafted, the citation number is removed from the plan step, and the article is removed from the Sources section. The knowledge content included in the steps remains in the plan. However, if a service rep redrafts the plan, the steps originally created from the deleted article are removed.
- For guidance plans, if a knowledge article cited in a service plan is archived after the plan is drafted, the citation remains in the plan step and the article remains listed in the Sources section. However, if a service rep redrafts the plan, the citation is removed from the step and the Sources list. The steps originally created from the archived article are also removed.
- Deleted and archived articles behave differently in dynamic plans, because service reps can't restart a dynamic plan. For the full breakdown by plan type, see [Best Practices for Grounding Service Assistant in Knowledge](https://help.salesforce.com/s/articleView?id=service.sp_knowledge_practices.htm&type=5&language=en_US).

**Knowledge Optimization for Agentforce Ingenstiosn Citations Considerations**

Achieving detailed service plans using knowledge grounding depends on how the content of your knowledge base is curated and how your data library is configured. For best practices on structuring knowledge articles and data libraries, see [Best Practices for Grounding Service Assistant in Knowledge](https://help.salesforce.com/s/articleView?id=service.sp_knowledge_practices.htm&release=264.0.0&type=5 "Review required permissions, data library setup guidelines, and considerations for grounding Service Assistant in your knowledge articles.").

- **[Best Practices for Grounding Service Assistant in Knowledge](https://help.salesforce.com/s/articleView?id=service.sp_knowledge_practices.htm&release=264.0.0&type=5)**  
    Review required permissions, data library setup guidelines, and considerations for grounding Service Assistant in your knowledge articles.
- **[Knowledge with Subagents in Service Assistant](https://help.salesforce.com/s/articleView?id=service.sp_knowledge_topic_information.htm&release=264.0.0&type=5)**  
    Understand how the amount and accuracy of information in knowledge articles and subagents work together to create a service plan.