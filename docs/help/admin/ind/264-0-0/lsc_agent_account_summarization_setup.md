---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d289cffb3021ca82dbc5229b36cf229e71c7859f669ec19a42adc1682308c8d0
title: Set Up Agentforce for Account Summarization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_agent_account_summarization_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_agent_account_summarization_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 373edb471776cefbe1c205aa129b03b7bce83bbc0a893617b6ea3c625838cc2c
description: To start using the Agentforce features, make sure you enable Einstein Setup, visit-specific topics and actions, and account summarization. Also verify that you have records set up in your org.
products:
  - Life Sciences
release: "264"
---
# Set Up Agentforce for Account Summarization

To start using the Agentforce features, make sure you enable Einstein Setup, visit-specific topics and actions, and account summarization. Also verify that you have records set up in your org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud for Customer Engagement Add-on license, Agentforce for Life Sciences Cloud, Flex Credits Metering, Agentforce Employee Agent, Einstein GPT Platform, Einstein GPT Copilot, and Einstein GPT Prompt Builder. Also available with Einstein GPT Trust and Genie Data Platform Starter add-on licenses.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d47597e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d47597e66 ">To enable Agentforce:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d47597e66 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d47597e66 ">To enable Account Summarization: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d47597e66 ">
              <p>Life Sciences Commercial Admin permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Access Life
                Sciences Customer Engagement Agentforce</p>
            </td>

          </tr>
        </tbody>
      </table>

Prerequisites

- To use Einstein Generative AI, turn on [Einstein Setup](http://google.com/url?q=https://help.salesforce.com/s/articleView?id%3Dai.generative_ai_enable.htm%26type%3D5&sa=D&source=docs&ust=1758896658352537&usg=AOvVaw01o0Zql90UfWoE_CeTEG9I&language=en_US).
- [Set up data to summarize accounts](https://help.salesforce.com/s/articleView?id=ind.lsc_account_summarization_data_setup.htm&release=264.0.0&type=5 "Account Summarization relies on data set up in your org. Review these prerequisites before setting up Account Summarization.").

Licenses

- Assign the following permission sets to your users:
    - Health Cloud Starter
    - Life Sciences Core
    - Prompt Template User
    - Access Life Sciences Customer Engagement Agentforce
- Assign licenses based on the the standard user's persona:
    - Assign the Life Sciences Key Account Management permission set to key account managers.
    - Assign the Life Sciences Field Medical permission set to medical science liaisons.
    - Assign the Life Sciences Field Sales Representative permission set to sales representatives.

1. From Setup, in the Quick Find box, enter Life Sciences for Customer Engagement Setup, and select it.
2. In the Enable Life Sciences Cloud for Customer Engagement Features section, turn on Territory-Based Derived Sharing admin settings.
3. In the Configure Account Summarization For Customer Engagement section, turn on the Account Summarization.
4. In the Set Up Agentforce for Visit Planning section, turn on Enable Visit Planning Actions and Topics.