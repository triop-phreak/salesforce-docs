---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 075288be4429972177890970157ca999ec793f84a516488a732b5db4eb1cea1c
title: Billing and Consumption for Service Assistant with Einstein for Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/sp_billing_einstein.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.sp_billing_einstein.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9f28d89f71a5d4b7e9bde9be7f1b834e7b020d9a5b6d0d44c0fd90f867007845
description: Learn how Service Assistant consumption occurs and how you’re billed when you have the Einstein for Service license.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Billing and Consumption for Service Assistant with Einstein for Service

Learn how Service Assistant consumption occurs and how you’re billed when you have the Einstein for Service license.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_note.png)

Note The Einstein for Service License only provides access to guidance service plans for Service Assistant for Case. It doesn't provide access to dyanmic service plans for Case or Service Assistant for Messaging or Voice.

.

## Plan Processing and Consumption

After Service Assistant is turned on and you've configured [eligibility criteria](https://help.salesforce.com/s/articleView?id=service.sp_eligibility_reference.htm&type=5&language=en_US), plan processing happens automatically and consumption of your Einstein Requests and Data 360 credits begins. This behavior is the default and can't be modified.

Here's how and when Service Assistant consumption occurs.

1. With the feature turned on and the eligibility criteria met for the case, Service Assistant automatically begins to create a case summary and identify a topic and instructions to assign to the case. In addition, the agent starts creating initial plan steps. Your Einstein Requests and Data 360 credits are consumed in both processes.
2. When a service rep clicks Draft Plan, Service Assistant generates a service plan using your topics and instructions and optional grounding sources, such as knowledge grounding through Agentforce Data Libraries. Your Einstein Requests and Data 360 credits are consumed.
3. When a service rep redrafts a service plan, your Einstein Requests and Data 360 credits are consumed again.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_note.png)

Note Agent actions aren't supported in Service Assistant, so billing details aren't included.

![Consumption processing](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_billing.png)

## Considerations

The described processing and consumption occur automatically for any new or in-progress cases immediately after you turn on Service Assistant and the eligibility criteria are met. The automatic behavior occurs even when:

- The case record page isn't opened.
- The case record page doesn't have the Service Assistant component installed.
- No users have the Service Planner User permission set assigned.

To limit your consumption, configure your eligibility criteria so that they're met only for a subset of your incoming cases. For example, exclude simple, repetitive cases and focus on more complex ones that require strict policy or guideline adherence. You can also set your eligibility criteria to make service plans available only for low-volume cases or only to users with the Service Planner User permission set.

In addition to the Data 360 credits consumed as outlined earlier, more Data 360 credits are consumed when you set up and use these optional features.

- Creation of plan steps from your knowledge articles through Agentforce Data Libraries (known as knowledge-based steps). See [Knowledge Grounding](https://help.salesforce.com/s/articleView?id=service.sp_knowled_topics.htm&language=en_US&type=5).
- Search and retrieval of similar cases that are listed at the bottom of the component. See [Similar Cases](https://help.salesforce.com/s/articleView?id=service.sp_sc_ov.htm&type=5&language=en_US).

## Billing Details

Here are the billing details for Service Assistant with the Einstein for Service license.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85659e171">Card</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85659e174">Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85659e177">How Usage Is Calculated</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85659e180">Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d85659e171 ">Agentforce Service Assistant</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d85659e174 ">Agentforce Service Assistant</td>

            <td data-label="How Usage Is Calculated" class="slds-cell-wrap" style="vertical-align:top;" headers="d85659e177 ">
              <p>Usage is calculated when an in-progress or new case meets the admin-configured
                eligibility criteria in Setup, even when:</p>
              <ul>
                <li>The case record page isn't opened.</li>

                <li>The case record page doesn't have the component installed.</li>

                <li>No users have the Service Planner User permission set assigned.</li>

              </ul>
              <p style="margin-bottom:0;">Usage is also calculated anytime a plan is generated when a service rep clicks Draft Plan
                or Redraft Plan in the Service Assistant component.</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d85659e180 ">See <a href="https://help.salesforce.com/s/articleView?id=service.sp_eligibility_reference.htm&amp;language=en_US&amp;type=5" target="_blank">Eligibility Criteria</a>.</td>

          </tr>
          <tr class="">
            <td data-label="Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d85659e171 ">Einstein Requests</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d85659e174 ">Einstein Requests</td>

            <td data-label="How Usage Is Calculated" class="slds-cell-wrap" style="vertical-align:top;" headers="d85659e177 ">
              <p>Usage is calculated based on API calls to the LLM gateway and at service plan
                generation runtime.</p>
              <p>Request consumption automatically occurs when:</p><a name="sp_billing_einstein__ul_ug3_qyn_y2c"><!-- --></a>
              <ul id="sp_billing_einstein__ul_ug3_qyn_y2c">
                <li>The case meets the admin-configured eligibility criteria and a topic is assigned.</li>

                <li>A plan summary is created when the case record page is loaded.</li>

                <li>A service rep clicks Draft Plan or Redraft Plan in the Service Assistant
                  component.</li>

              </ul>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d85659e180 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage.htm&amp;type=5&amp;language=en_US" target="_blank">Einstein Usage</a>.</td>

          </tr>
          <tr class="">
            <td data-label="Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d85659e171 ">
              <p style="margin-bottom:0;">Data Service</p>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d85659e174 ">
              <p style="margin-bottom:0;">Batch Data Pipeline</p>
            </td>

            <td data-label="How Usage Is Calculated" class="slds-cell-wrap" style="vertical-align:top;" headers="d85659e177 ">
              <p style="margin-bottom:0;">Usage is calculated based on the amount of batch data processed by <span>Data 360</span> data streams across all connectors.</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d85659e180 ">This usage applies to both the knowledge grounding and similar cases features.
            </td>

          </tr>
          <tr class="">
            <td data-label="Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d85659e171 ">
              <p style="margin-bottom:0;">Data Services</p>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d85659e174 ">
              <p style="margin-bottom:0;">Data Queries</p>
            </td>

            <td data-label="How Usage Is Calculated" class="slds-cell-wrap" style="vertical-align:top;" headers="d85659e177 ">
              <p style="margin-bottom:0;">Usage is calculated based on the number of records processed. The count of records
                processed depends on the structure of a query and other related factors, such as the
                total number of records in the objects being queried.</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d85659e180 ">This usage applies to both the knowledge grounding and similar cases features.</td>

          </tr>
          <tr class="">
            <td data-label="Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d85659e171 ">Data Service </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d85659e174 ">Activate DMO - Streaming</td>

            <td data-label="How Usage Is Calculated" class="slds-cell-wrap" style="vertical-align:top;" headers="d85659e177 ">Usage is calculated based on the number of records processed in the DMO. Records
              processed are based on the number of new records created or updated in the DMO per
              Activation.</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d85659e180 ">This usage applies to both the knowledge grounding and similar cases features.
            </td>

          </tr>
          <tr class="">
            <td data-label="Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d85659e171 ">Data Service</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d85659e174 ">Batch Calculated Insights</td>

            <td data-label="How Usage Is Calculated" class="slds-cell-wrap" style="vertical-align:top;" headers="d85659e177 ">Usage is calculated based on the number of records in all underlying objects used in
              creating the Calculated Insight each time it runs.</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d85659e180 ">This usage applies to the similar cases feature. </td>

          </tr>

          <tr class="">
            <td data-label="Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d85659e171 ">Data Storage</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d85659e174 ">Storage Beyond Allocation</td>

            <td data-label="How Usage Is Calculated" class="slds-cell-wrap" style="vertical-align:top;" headers="d85659e177 ">Usage is calculated based on the amount of storage used above the amount
              allocated.</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d85659e180 ">
              <p>Storage refers to the amount of data stored in <span>Data 360</span>.</p>
              <p style="margin-bottom:0;">Data you ingest into <span>Data 360</span> for Service Assistant is counted toward
                your storage allocation. This includes your knowledge articles using Agentforce Data
                Libraries and case record data for the similar cases feature. If you use more data than is
                allocated, usage is charged.</p>
            </td>

          </tr>
        </tbody>
      </table>