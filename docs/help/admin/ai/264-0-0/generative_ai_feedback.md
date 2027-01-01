---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 68357191858cd3a483ea90b645b5bace1c19db553587bb84a9eab3c6a11192f7
title: Einstein Audit and Feedback Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/generative_ai_feedback.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6814dab297f215b10fbe9e461b20637bdc678e76e0da977f9257018121f87275
description: Collect and store Einstein generative AI audit and feedback data in Data 360 and enhance your generative AI applications with feedback analytics, prompt adjustments, and Einstein Trust Layer functionality such as data masking and toxicity detection.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Einstein Audit and Feedback Data

Collect and store Einstein generative AI audit and feedback data in Data 360 and enhance your generative AI applications with feedback analytics, prompt adjustments, and Einstein Trust Layer functionality such as data masking and toxicity detection.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with an Einstein for Sales, Einstein for Platform, Einstein for Service, Einstein 1 Service, or Einstein GPT Service add-on. To purchase add-ons, contact your Salesforce account executive.</td></tr></tbody></table>

## Types of Data Collected

Data 360 collects and stores these types of audit and feedback data.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:18.181818181818183%">
          <col style="width:18.181818181818183%">
          <col style="width:54.54545454545454%">
          <col style="width:9.090909090909092%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d48347e74">Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d48347e77">Source</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d48347e80">Data Collected</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d48347e83">Includes User Data</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d48347e74 ">Generative AI audit data</td>

            <td data-label="Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d48347e77 ">LLM Gateway</td>

            <td data-label="Data Collected" class="slds-cell-wrap" style="vertical-align:top;" headers="d48347e80 ">
              <ul>
                <li>Prompt template ID and details</li>

                <li>Request metadata and request ID</li>

                <li>Org ID</li>

                <li>Region and Language</li>

                <li>Hydrated prompt text</li>

                <li>Final PII-masked prompt text</li>

                <li>Retrieved data</li>

                <li>LLM response text</li>

                <li> Final PII-unmasked response text</li>

                <li> Response safety score</li>

                <li> Response toxicity scores</li>

                <li> LLM details and parameters (vendor model details and temperature)</li>

              </ul>
            </td>

            <td data-label="Includes User Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d48347e83 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d48347e74 ">Feedback data</td>

            <td data-label="Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d48347e77 ">Feedback API</td>

            <td data-label="Data Collected" class="slds-cell-wrap" style="vertical-align:top;" headers="d48347e80 ">
              <ul>
                <li>Thumbs up and thumbs down reactions and reason text</li>

                <li>Accept, regenerate, modify, and decline or ignore</li>

                <li>Modified final response used</li>

              </ul>
            </td>

            <td data-label="Includes User Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d48347e83 ">No</td>

          </tr>
        </tbody>
      </table>

- **[Set Up Einstein Generative AI Audit and Feedback](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_enable.htm&release=264.0.0&type=5)**  
    To collect Einstein generative AI audit and feedback data, turn it on in Einstein Setup. For orgs with only one dataspace, it’s turned on by default when Agentforce is turned on.
- **[Data Model for Generative AI Audit and Feedback](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_data_model.htm&release=264.0.0&type=5)**  
    Understand and analyze your Einstein generative AI audit and feedback data by using the appropriate data model objects (DMOs). Einstein generative AI Audit and Feedback data is streamed to data lake objects (DLOs) in Data 360 and mapped to DMOs. Agent Analytics and other observability tools consume this data to provide insights into the behavior and performance of AI solutions.
- **[Share Insights from Einstein Generative AI Audit and Feedback Data](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_analytics.htm&release=264.0.0&type=5)**  
    Share insights from your org’s Einstein generative AI audit and feedback data with your team. Use pre-built dashboards and reports, running queries, and building Data 360 reports.
- **[Access Einstein Generative AI Audit and Feedback Data Reports and Dashboards](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_install_report.htm&release=264.0.0&type=5)**  
    Access the Einstein generative AI audit and feedback reports and dashboards directly from Data 360, after turning on the Einstein generative AI data collection and storage. You can access the Einstein generative AI and feedback data dashboard.
- **[Set Up Email Notifications for Specific Types of Audit and Feedback Data](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_review_feedback.htm&release=264.0.0&type=5)**  
    Use pre-built flows to automate the process of sending email notifications for specific content quality issues or user feedback thresholds or conditions. For example, you can be alerted if the percentage of toxicity in the responses is over the specified threshold.
- **[Billing Considerations for Audit and Feedback](https://help.salesforce.com/s/articleView?id=ai.generative_ai_audit_feedback_usage_types.htm&release=264.0.0&type=5)**  
    Generative AI Audit and Feedback consumes Data 360 credits for storage used over the allocated amount.
- **[Implement Data Governance Permissions for Audit and Feedback Objects](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_data_governance.htm&release=264.0.0&type=5)**  
    Audit and feedback data can contain sensitive information, such as personally identifying information (PII), that you want to redact or hide from unauthorized users. Use Data Cloud Data Governance to protect sensitive data by setting up dynamic data masking and field-specific data exclusion policies. Grant access to the impacted Data 360 objects according to an access policy.

#### See Also

- [_Salesforce Blog_: How to Create a Continuous Optimization Loop with Salesforce Einstein and Data Cloud](https://admin.salesforce.com/blog/2024/how-to-create-a-continuous-optimization-loop-with-salesforce-einstein-and-data-cloud)