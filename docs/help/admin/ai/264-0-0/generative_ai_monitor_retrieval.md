---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 30a7222849f83ba8c746d2bf1f313c693af28be122449a0d443f8c69b5b9b8cf
title: Knowledge/RAG Quality Data and Metrics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/generative_ai_monitor_retrieval.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.generative_ai_monitor_retrieval.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ea2ae66816cf47ee29d0e0aee55986a1ab0a3187f227f24c69f02bf9e7bc45d6
description: Monitor knowledge retrieval quality scores for your Agentforce and generative AI solutions in production and sandbox environments. Use Agent Analytics and built-in dashboards and reports to track run-time performance, view trends, and identify areas to improve. Retrieval Augmented Generation (RAG) quality metrics help you identify problem patterns, conduct root cause analysis, and fine-tune your RAG-powered solutions.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Knowledge/RAG Quality Data and Metrics

Monitor knowledge retrieval quality scores for your Agentforce and generative AI solutions in production and sandbox environments. Use Agent Analytics and built-in dashboards and reports to track run-time performance, view trends, and identify areas to improve. Retrieval Augmented Generation (RAG) quality metrics help you identify problem patterns, conduct root cause analysis, and fine-tune your RAG-powered solutions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note RAG quality metrics are supported for individual and ensemble retrievers.

## RAG Quality Metrics

Use quality metrics to track run-time performance, view trends, and identify areas to improve in RAG-powered solutions. RAG quality metrics help you identify problem patterns, conduct root cause analysis, and fine-tune your RAG configuration.

 
| Metric Name | Description |
| --- | --- |
| Context Precision | Measures the relevance of the retrieved context, calculated based on both the question and context. What proportion of the right knowledge was found? |
| Faithfulness | Measures the factual consistency of the generated answer against the given context. How well did the agent use the retrieved knowledge? |
| Answer Relevance | Measures how pertinent the generated answer is to the given prompt. How completely and how well is the question answered? |

## Common Patterns in RAG Quality Metrics

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:40%">
          <col style="width:40%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18144e143">Pattern</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18144e146">Indication</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18144e149">Investigate</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d18144e143 ">High Faithfulness, Low Context Relevance</td>

            <td data-label="Indication" class="slds-cell-wrap" style="vertical-align:top;" headers="d18144e146 ">
              <p>The answer is grounded in the retrieved context, but that context isn’t
                relevant to the query. As a result, the answer relevance is also likely low. </p>
              <p style="margin-bottom:0;">This
                symptom likely indicates a problem in the retrieval.</p>
            </td>

            <td data-label="Investigate" class="slds-cell-wrap" style="vertical-align:top;" headers="d18144e149 ">
              <ul>
                <li>Does the content actually exist in the knowledge store?</li>

                <li>Is the number of returned results sufficiently high? </li>

                <li>Are the correct result ﬁelds selected?</li>

                <li>Is the search string well formed?</li>

                <li>For non-English content, is the multilingual embedding model selected?</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d18144e143 ">Low Faithfulness, High-Context Relevance</td>

            <td data-label="Indication" class="slds-cell-wrap" style="vertical-align:top;" headers="d18144e146 ">
              <p>The answer isn’t grounded in the context, even though that context is relevant
                to the query. Answer relevance is also likely low. </p>
              <p style="margin-bottom:0;">This symptom likely indicates
                a problem in the LLM generation. It’s possibly due to a shortcoming in prompt
                engineering. Example: A failure of the LLM failing to give sufficiently strong
                instructions to follow the provided context.</p>
            </td>

            <td data-label="Investigate" class="slds-cell-wrap" style="vertical-align:top;" headers="d18144e149 ">
              <ul>
                <li>Is the prompt template well written?</li>

                <li>Is the LLM sufficiently capable to perform the required reasoning task? If
                  not, select a different LLM or LLM version.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d18144e143 ">High Faithfulness and High-Context Relevance, Low-Answer Relevance</td>

            <td data-label="Indication" class="slds-cell-wrap" style="vertical-align:top;" headers="d18144e146 ">
              <p>The answer is grounded in the context. That context is relevant to the query.
                However, the answer relevance is still low. </p>
              <p style="margin-bottom:0;">This symptom likely indicates that
                insufficient context was retrieved to fully answer the query. The problem is
                likely in the retrieval, particularly in the recall of the retrieval.</p>
            </td>

            <td data-label="Investigate" class="slds-cell-wrap" style="vertical-align:top;" headers="d18144e149 ">
              <ul>
                <li>Does the content actually exist in the knowledge store?</li>

                <li>Is the number of returned results sufficiently high? </li>

                <li>Are the right result ﬁelds selected?</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Billing Considerations

Collecting and scoring RAG quality metrics increases your org’s credit consumption rate, including LLM calls and Data 360 features. For example, RAG retrieval is a Data 360 (system-level) operation that's not tied to the asking user’s context. To learn more, see:

- Agentforce: [Flex Credits Billable Usage Types](https://help.salesforce.com/s/articleView?id=ai.usage_flex_credits.htm&release=264.0.0&type=5 "Using Agentforce and embedded AI features can impact credit consumption.")
- Data 360: [Billing Considerations for Audit and Feedback](https://help.salesforce.com/s/articleView?id=ai.generative_ai_audit_feedback_usage_types.htm&release=264.0.0&type=5 "Generative AI Audit and Feedback consumes Data 360 credits for storage used over the allocated amount.")

- **[Set Up Knowledge/RAG Quality Data and Metrics](https://help.salesforce.com/s/articleView?id=ai.generative_ai_monitor_retrieval_setup.htm&release=264.0.0&type=5)**  
    Turn on Knowledge/RAG Quality Data and Metrics to collect and store, in Data 360, quality scores and other data about knowledge retrievals. For orgs with only one dataspace, it’s turned on by default when Agentforce is turned on.
- **[Data Model for Knowledge/RAG Quality Data and Metrics](https://help.salesforce.com/s/articleView?id=ai.generative_ai_monitor_retrieval_data_model.htm&release=264.0.0&type=5)**  
    Use the data in these data model objects (DMOs) and data lake objects (DLOs) to build reports, dashboards, and queries that provide insights into knowledge retrieval events.
- **[Gain Insights from Knowledge/RAG Quality Data and Metrics](https://help.salesforce.com/s/articleView?id=ai.generative_ai_monitor_retrieval_use.htm&release=264.0.0&type=5)**  
    To analyze Knowledge/RAG Quality Data and Metrics data, you can use pre-built dashboards and reports, or you can build your own. You can also run queries on the DMOs.
- **[Implement Data Governance Permissions for Knowledge/RAG Quality Metrics and Data Objects](https://help.salesforce.com/s/articleView?id=ai.generative_ai_monitor_retrieval_data_governance.htm&release=264.0.0&type=5)**  
    Knowledge/RAG Quality Metrics and Data can contain sensitive information, such as personally identifying information (PII), that you want to redact or hide from unauthorized users. Use Data Cloud Data Governance to protect sensitive data by setting up dynamic data masking and field-specific data exclusion policies. Grant access to the impacted Data 360 objects according to an access policy.

#### See Also

- [Govern Content for AI Consumption](https://help.salesforce.com/s/articleView?id=005460254&type=1&language=en_US)