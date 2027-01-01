---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 913cad145685833dded3db5c2c46a7c8130cae879216aec617148c4253424ed0
title: Mask Protected Data in Agentforce Session Logs (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agentforce_observe_data_mask.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agentforce_observe_data_mask.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cd53ee85f94de304c37424e1b77a97b4ce86ce556f377cd779cd4d3c6208ddaf
description: Mask personally identifiable information (PII), such as phone numbers, email addresses, and Social Security numbers, retrieved from Agentforce Session Trace or Audit and Feedback data. When someone queries a protected free-text field, Data 360 Dynamic Data Masking redacts the PII it detects and leaves the surrounding text readable. Users see redactions instead of PII in observability apps, queries, reports, dashboards, and APIs.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Mask Protected Data in Agentforce Session Logs (Beta)

Mask personally identifiable information (PII), such as phone numbers, email addresses, and Social Security numbers, retrieved from Agentforce Session Trace or Audit and Feedback data. When someone queries a protected free-text field, Data 360 Dynamic Data Masking redacts the PII it detects and leaves the surrounding text readable. Users see redactions instead of PII in observability apps, queries, reports, dashboards, and APIs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Data 360. Dynamic Data Masking requires the Data 360 Dynamic Data Masking license. Setup is in the Data 360 Governance app.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d229519e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d229519e72 ">To tag fields:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d229519e72 ">Data Cloud admin with the Data Cloud Architect permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d229519e72 ">To create Dynamic Data Masking policies:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d229519e72 ">Data Cloud admin with the Data Cloud Architect permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note Dynamic data masking is Generally Available in Data 360. Applying it to Agentforce session tracing and audit and feedback data session logs is a beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](http://salesforce.com) or a written Unified Pilot Agreement if executed by Customer. Use of this beta service is at the Customer's sole discretion.

#### See Also

- [Salesforce Help: Dynamic Data Masking Policies in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_dynamic_data_masking_policies.htm&type=5&language=en_US)
- [Trailhead: Data 360 Governance: Quick Look](https://trailhead.salesforce.com/content/learn/modules/data-cloud-governance-quick-look)

## Dynamic Data Masking and Free-Text Fields

Dynamic Data Masking redacts sensitive values in free-text fields when users query them. The stored value doesn’t change. The underlying data in the Data Cloud Data Lake Object (DLO) remains governed by your Data 360 access and retention configuration. For example, `ContentText_c` in the AI Agent Interaction Message DLO contains chat transcript content, including user inputs and agent responses.

Free-Text Fields in Agentforce Session Tracing DLOs

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:33.33333333333333%">
            <col style="width:66.66666666666666%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d229519e161">Entity</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d229519e164">Free-Text Fields</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d229519e161 "><code>AIAgentInteractionMessage</code></td>

              <td data-label="Free-Text Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d229519e164 ">
                <ul>
                  <li><code>ContentText__c</code></li>

                  <li><code>AiAgentSessionParticipantId__c</code></li>

                  <li><code>SessionOwnerId__c</code></li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d229519e161 "><code>AIAgentSessionParticipant</code></td>

              <td data-label="Free-Text Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d229519e164 ">
                <ul>
                  <li><code>ParticipantId__c</code></li>

                  <li><code>IndividualId__c</code></li>

                  <li><code>ParticipantAttributeText__c</code></li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d229519e161 "><code>AIAgentInteractionStep</code></td>

              <td data-label="Free-Text Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d229519e164 ">
                <ul>
                  <li><code>InputValueText__c</code></li>

                  <li><code>OutputValueText__c</code></li>

                  <li><code>ErrorMessageText__c</code></li>

                  <li><code>AttributeText__c</code></li>

                  <li><code>PreStepVariableText__c</code></li>

                  <li><code>PostStepVariableText__c</code></li>

                </ul>
              </td>

            </tr>
          </tbody>
        </table>

Free -Text Fields in Audit and Feedback DLOs

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:33.33333333333333%">
            <col style="width:66.66666666666666%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d229519e277">Entity</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d229519e280">Free-Text Fields</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d229519e277 "><code>GenAIFeedback</code></td>

              <td data-label="Free-Text Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d229519e280 ">
                <ul>
                  <li><code>userId__c</code></li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d229519e277 "><code>GenAIFeedbackDetail</code></td>

              <td data-label="Free-Text Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d229519e280 ">
                <ul>
                  <li><code>feedbackText__c</code></li>

                  <li><code>appFeedback__c</code></li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d229519e277 "><code>GenAIRetrieverRequest</code></td>

              <td data-label="Free-Text Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d229519e280 ">
                <ul>
                  <li><code>QueryText__c</code></li>

                  <li><code>RequestInfoText__c</code></li>

                  <li><code>SourceAdditionalInfoTxt__c</code></li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d229519e277 "><code>GenAIGatewayRequest</code></td>

              <td data-label="Free-Text Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d229519e280 ">
                <ul>
                  <li><code>prompt__c</code></li>

                  <li><code>maskedPrompt__c</code></li>

                  <li><code>userId__c</code></li>

                  <li><code>sessionId__c</code></li>

                  <li><code>parameters__c</code></li>

                  <li><code>stopSequences__c</code></li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d229519e277 "><code>GenAIGeneration</code></td>

              <td data-label="Free-Text Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d229519e280 ">
                <ul>
                  <li><code>responseText__c</code></li>

                  <li><code>maskedResponseText__c</code></li>

                  <li><code>responseParameters__c</code></li>

                </ul>
              </td>

            </tr>
          </tbody>
        </table>

### Prerequisites

- Data 360 Dynamic Data Masking is available in your org.
- Agentforce Session Tracing, Audit and Feedback (including Knowledge/RAG Quality Data and Metrics) is turned on in your org.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note Masking is off by default.

### Apply the Free Text Field Tag

Apply the Free Text Field tag to the field that you want to protect. The Free Text Field tag is an out-of-the-box tag in the Securable Data taxonomy. A field with this tag is treated as unstructured data for masking at query time.

For a list of supported tags, see “Pattern-Based Data Masking” in [Einstein Trust Layer Region and Language Support](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_lang_region.htm&type=5&language=en_US).

1. In the Data 360 app, go to **Tags**, and find the **Free Text Field** tag in the **Securable Data** taxonomy.
2. Open the DLO that contains the field that you want to protect.
3. Select **Manage Tag**, and then search for **Free Text Field**.
4. Apply the tag to the field, such as `ContentText_c`.

For details, see [Create a Tag](https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_tag.htm&type=5&language=en_US).

### Create a Dynamic Data Masking Policy

Create a Dynamic Data Masking policy for the tagged field.

1. In Data 360, go to **Data Governance**, and open **Policies**.
2. Select **New Policy**, and then select **Dynamic Data Masking Policy**.
3. Enter a policy name, and configure the policy visibility.
4. For the data type, select **String**. For the data classification, select **Unstructured Data**.
5. Select the sensitive entity types to mask, such as email addresses, phone numbers, and Social Security numbers.
6. Select a masking method.
    
    - **Redaction** replaces detected characters with `X`.
    - **Nullification** removes the detected value.
7. Define who the policy applies to: all users, or users who meet the conditions that you specify.
8. Save and activate the policy.

For details, see [Create a Dynamic Data Masking Policy for Structured Data in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_dynamic_data_masking_policy.htm&type=5&language=en_US).

### Validate the Masking Results

Verify that the data masking appears in a query as expected.

1. Run test conversations with representative sensitive data to populate the DLO.
2. Query the tagged DLO field through Data 360.
3. Confirm that the sensitive values that you configured are masked correctly in the query results.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_example.png)

Example

With redaction turned on, the email address `jane.doe@example.com` appears in query results as `XXXXXXXXXXXXXXXXXXXX`.

### Configure Orgs with Multiple Data Spaces

If your org uses multiple data spaces, create the required tags and policies in each data space where the DLO is used. Configuration in the default data space doesn’t apply to other data spaces automatically, so validate masking results separately in each one.

### Considerations

Masking is off by default. Turn it on when compliance needs outweigh tradeoffs.

- Free-text fields are supported. Audio recordings aren't currently supported.
- Query performance: Dynamic Data Masking runs at query time. Latency increases slightly, typically around 10%. Queries that scan large volumes of data, mask many rows, or use many tags can take longer. To minimize impact, filter queries to the time range and fields you need. Tag only fields that contain sensitive data. Test in a sandbox before enabling in production.