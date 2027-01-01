---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bd3eccb4ee2abaaa0bbfcfdedfdcabd474e77bdd008c43e49cbe8ee59ce7af23
title: Einstein Decision Marketing Flow Element
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_mktg_einstein_decision.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_mktg_einstein_decision.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: adf086b9f481770b3257f8297023886a8641169d464763846adc1f82e6a636c1
description: Determine a user’s level of email engagement by using Einstein Engagement Frequency or Einstein Engagement Scoring. You can also route users through the flow based on that engagement level. This element performs the equivalent of an if-then statement.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Einstein Decision Marketing Flow Element

Determine a user’s level of email engagement by using Einstein Engagement Frequency or Einstein Engagement Scoring. You can also route users through the flow based on that engagement level. This element performs the equivalent of an if-then statement.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">This feature is available in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Marketing Cloud <strong>Growth</strong> or <strong>Advanced</strong> Edition.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

The data graph associated with the flow must match the data graph select in Setup and meet these requirements at a minimum. The data graph can include other objects and attributes.

- The primary DMO of the data graph is Unified Individual.
- The Unified Individual DMO in the data graph includes the Individual Identity Link DMO as a related object.
- The Individual Identity Link DMO in the data graph includes the Individual DMO as a related object.
- The Individual DMO in the data graph includes the Contact Point Email DMO as a related object.
- If you’re using the Einstein Engagement Scoring model, the Contact Point Email DMO in the data graph must include the Einstein Engagement Score DMO as a related object. In the Einstein Engagement Score DMO, you must select the attributes that correspond to the engagement metrics that you use in Flow Builder, for example, Email Click Likelihood, Email Open Likelihood, and Email Subscribe Likelihood.
- If you’re using the Einstein Engagement Frequency model, the Contact Point Email DMO in the data graph must include the Einstein Engagement Frequency DMO as a related object. In the Einstein Engagement Score DMO, you must select the Email Engagement Classification attribute.

![Data Graph showing required Data Model Objects with Email Engagement Frequency selected](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_ref_element_mktg_einstein_decision_data_graph.png)

## Usage

The Einstein Decision action element is available in automation event-triggered flows, broadcast flows, on-demand flows, and segment-triggered flows.

## Set Input Values

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:24.509803921568626%">
          <col style="width:75.49019607843137%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d292296e136">Input Parameter</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d292296e139">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d292296e136 ">
              <strong class="uicontrol">Label</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d292296e139 ">The label for this element on the canvas.</td>

          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d292296e136 ">
              <strong class="uicontrol">API Name</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d292296e139 ">
              <p>The requirement for uniqueness applies only to elements within the current flow.
                Two elements can have the same API name, provided they're used in different flows.
              </p>
              <p style="margin-bottom:0;">An API name can include underscores and alphanumeric characters without spaces. It
                must begin with a letter and can’t end with an underscore. It also can’t have two
                consecutive underscores.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d292296e136 ">
              <strong class="uicontrol">Description</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d292296e139 ">Description of this element.</td>

          </tr>
        </tbody>
      </table>

**Einstein Decision Element Configuration**

![The Einstein Decision element with a label of Campaign Email.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_ref_element_mktg_einstein_decision_configuration.png)

## Select Decision Model

Select which engagement model the flow uses to determine the flow’s path.

- Scoring: Einstein Engagement Scoring uses customer data and machine learning to assign scores for each contact's likelihood to engage with emails or to interact with push notifications. To use Einstein Engagement Scoring, turn it on in your org and make sure that the Einstein Engagement Score data model object (DMO) is included in the data graph associated with the flow.
- Frequency: Einstein Engagement Frequency evaluates users and determines the optimal number of email messages to send. To use Einstein Engagement Frequency, turn it on in your org and make sure that the Einstein Engagement Frequency DMO is included in the data graph associated with the flow.

## Scoring Configuration

If you select Einstein Engagement Scoring as the engagement model, select the metric that the flow uses to determine each user’s path.

- Open Likelihood: Select paths based on how likely the customer is to open a message.
- Click Likelihood: Select paths based on how likely the customer is to click a link in a message.
- Unsubscribe Likelihood: Select paths based on how likely the customer is to unsubscribe from your list.

Then, add up to four paths. You must add at least one path.

- Most likely: The user has the highest likelihood of engaging. For example, the user has the highest likelihood of clicking a link in an email.
- More likely: The user has an above-average likelihood of engaging.
- Less likely: The user has a below average likelihood of engaging.
- Least likely: The user has the least likelihood of engaging.

## Frequency Configuration

If you select Einstein Engagement Frequency as the engagement model, you can add up to four paths. You must add at least one path.

- Oversaturated: The user has received too many messages.
- Almost Saturated: The user has received nearly too many messages.
- On Target: The user has received the right number of messages.
- Overlooked: The user has received too few messages.