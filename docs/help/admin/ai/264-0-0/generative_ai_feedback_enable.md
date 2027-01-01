---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e4a1aab8a79ec1c5deee63e169bdc73ec37905766fc53607e58e616c0d09a3dd
title: Set Up Einstein Generative AI Audit and Feedback
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/generative_ai_feedback_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 07d2af49ea640b2c81d068a0755240b08d88b48d1e3478b1915fae23ba3864a0
description: To collect Einstein generative AI audit and feedback data, turn it on in Einstein Setup. For orgs with only one dataspace, it’s turned on by default when Agentforce is turned on.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Set Up Einstein Generative AI Audit and Feedback

To collect Einstein generative AI audit and feedback data, turn it on in Einstein Setup. For orgs with only one dataspace, it’s turned on by default when Agentforce is turned on.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with an Einstein for Sales, Einstein for Platform, Einstein for Service, Einstein 1 Service, or Einstein GPT Service add-on. To purchase add-ons, contact your Salesforce account executive.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d212409e61">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d212409e61 ">To turn on data collection:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d212409e61 ">View Setup </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d212409e61 ">AND</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d212409e61 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note

- Turning on Agentforce automatically turns on Einstein Audit and Feedback Data and Knowledge/RAG Quality Data and Metrics. However, turning off Agentforce doesn't automatically turn these features off. You turn them off manually in Setup.
- To turn on Einstein generative AI data collection and storage, make sure that Data 360 is provisioned in your Salesforce org and that you’ve turned on Einstein.
- Agentforce Session Tracing requires Salesforce Standard Data Model version 1.130 or higher.
- To access pre-built reports and dashboards, make sure that you have Data Cloud User permissions. See [Create Data Cloud Users and Assign Permissions](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_walkthrough.htm&language=en_US).
- Salesforce stores Generative AI Audit and Feedback data in a data space in Data 360. See [Data Model for Generative AI Audit and Feedback](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_data_model.htm&release=264.0.0&type=5 "Understand and analyze your Einstein generative AI audit and feedback data by using the appropriate data model objects (DMOs). Einstein generative AI Audit and Feedback data is streamed to data lake objects (DLOs) in Data 360 and mapped to DMOs. Agent Analytics and other observability tools consume this data to provide insights into the behavior and performance of AI solutions.").

1. Verify that you have the latest version of the Salesforce Standard Data Model (version 1.130 or higher) in your Salesforce org (sandbox or production). From Setup, go to **Apps** -> **Packaging** -> **Installed Packages** -> **Salesforce Standard Data Model**. To get the required version, see [this knowledge article](https://help.salesforce.com/s/articleView?id=002234049&type=1&language=en_US) for the install URL for the version you want to install, and then follow the instructions.
2. From Setup, in the Quick Find box, enter Einstein Audit, and then select **Einstein Audit, Analytics, and Monitoring Setup**.
3. On the Einstein Audit, Analytics, and Monitoring Setup page, turn **Audit and Feedback** on or off.
    1. Turn on **Audit and Feedback** to start collecting data in Data 360. The system provisions your data model, which can take a few minutes, and then starts collecting data.
    2. Turn off **Audit and Feedback** to stop collecting data and automatically turn off any dependent features.
        
        Suspending data collection keeps your existing data so that you can resume later. Dashboards, queries, and reports show a gap during which data collection is turned off.
4. For **Dataspace**, accept the default (default dataspace) or select a different target [data space](https://help.salesforce.com/s/articleView?id=data.c360_a_data_spaces.htm&language=en_US) in which to store the audit and feedback data.
    
    - If you use a Data Cloud One companion connection to connect your orgs to Data Cloud, you see only the data spaces that are shared with your companion org.
    - If you use a data space that's shared with your [companion org](https://help.salesforce.com/s/articleView?id=data.c360_a_connect_salesforce_orgs.htm&language=en_US), make sure that the initialization status for the shared data space is Active. See [Monitor Data Cloud Companion Connections](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_one_monitoring.htm&language=en_US) and [Data Cloud One Companion Connection Statuses](https://help.salesforce.com/s/articleView?id=data.c360_a_companion_connection_statuses.htm&language=en_US).
5. [Verify](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_install_report.htm&release=264.0.0&type=5 "Access the Einstein generative AI audit and feedback reports and dashboards directly from Data 360, after turning on the Einstein generative AI data collection and storage. You can access the Einstein generative AI and feedback data dashboard.") that the pre-built reports and dashboards are installed and available. It can take a few minutes for the installation to complete.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)
    
    Note After Einstein Generative AI data collection is enabled, it can take a few minutes for the reports and dashboards to become available. If for any reason the reports and dashboards aren’t installed after enabling data collection, the system will continue to retry installation.
    
    Data collection for Einstein generative AI audit and feedback begins after you turn on data collection and storage. Collected data appears in Data Cloud within 24 hours and refreshes hourly thereafter.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)
    
    Note Turning on **Audit and Feedback** also activates some Calculated Insights used to measure Prompt Builder usage and feedback. If you don’t plan to use Prompt Builder, you can safely deactivate them. See [Enable Prompt Performance Metrics in Prompt Builder (Beta)](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_enable_prompt_performance_metrics.htm&type=5&language=en_US) for more information.
6. Protect access to collected Agentforce Session Tracing data that is sensitive. Hide sensitive data from unauthorized users. Stored data can contain personally identifying information (PII), protected health information (PHI), payment card information (PCI), and other sensitive information.
    
    - Use dynamic data masking to redact, nullify, or round sensitive data. For instructions, see [Dynamic Data Masking Policies in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_dynamic_data_masking_policies.htm&type=5&language=en_US).
    - Apply permissions at the data space level. That way, only authorized users can view or query this data. By default, users with the Data Cloud Architect (formerly the Data Cloud Admin) permission set have access to all the data. For instructions, see [Implement Data Governance Permissions for Agentforce Session Tracing Objects](https://help.salesforce.com/s/articleView?id=ai.generative_ai_session_trace_data_governance.htm&release=264.0.0&type=5 "Use Data Cloud Data Governance to protect sensitive data by setting up dynamic data masking and field-specific data exclusion policies. Grant access to the impacted Data 360 objects according to an access policy.").
    - The Salesforce System Admin profile includes the Manage All Data Space definition permission, which grants users access to all Data Spaces. If the default Allow All policy is active in the org, users with the System Admin profile can query all Data 360 DMOs. To preserve data security, we recommend deleting the default Allow All policy or editing its scope to apply to specific users. For instructions, see [Data Governance in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_data_gov_capabilities.htm&type=5&language=en_US).

#### See Also

- [Share Insights from Einstein Generative AI Data Reports and the Audit Trail](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_analytics.htm&release=264.0.0&type=5 "Share insights from your org’s Einstein generative AI audit and feedback data with your team. Use pre-built dashboards and reports, running queries, and building Data 360 reports.")
- [Set Up Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&release=264.0.0&type=5 "Set up Einstein generative AI to get access to powerful generative AI features.")