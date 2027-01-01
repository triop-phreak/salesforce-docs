---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 722e33385ffb1fb16cfb756a3202d6a184fae2afe1569979df151230029dbd39
title: Agents and Data Usage in Personalization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_agentforce_data_usage_in_personalization.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_agentforce_data_usage_in_personalization.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c43425196e45fdac42a9a0d65c6a141242a2c966f05a52de99b37ea8c1ad8f7f
description: When using Agentforce along with Salesforce Personalization, review this table to understand the type of data used by agents.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Agents and Data Usage in Personalization

When using Agentforce along with Salesforce Personalization, review this table to understand the type of data used by agents.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Unlimited</strong>, <strong>Professional</strong>, and <strong>Developer</strong> editions with <span>Data 360</span>.</td></tr></tbody></table>

The table lists both the Customer Data that is used, which is data submitted by the Customer to our services as defined in our Main Services Agreement (MSA), and the usage data that is used, which is data relating to users’ interactions with Salesforce. Data submitted to an agent may be used to train AI models, to improve your services and features, or to develop new features that you can access without additional cost.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <thead class="slds-text-title_caps ">
        <tr><th class="slds-cell-wrap" scope="col" id="d23316e65">feature</th>
        <th class="slds-cell-wrap" scope="col" id="d23316e68">Customer data and salesforce objects used</th>
        <th class="slds-cell-wrap" scope="col" id="d23316e71">generative ai model used</th>
        <th class="slds-cell-wrap" scope="col" id="d23316e74">global model used</th>
      </tr></thead>
      <tbody><tr class="">
        <td class="slds-cell-wrap" data-label="feature" headers="d23316e65">Agent Action: Understand User Intent</td>
        <td class="slds-cell-wrap" data-label="Customer data and salesforce objects used" headers="d23316e68">NA</td>
        <td class="slds-cell-wrap" data-label="generative ai model used" headers="d23316e71">Yes</td>
        <td class="slds-cell-wrap" data-label="global model used" headers="d23316e74">No</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="feature" headers="d23316e65">Agent Action: Get Personalized Recommendations</td>
        <td class="slds-cell-wrap" data-label="Customer data and salesforce objects used" headers="d23316e68">
          <p>User engagement data from DMOs</p>
        </td>
        <td class="slds-cell-wrap" data-label="generative ai model used" headers="d23316e71">Yes</td>
        <td class="slds-cell-wrap" data-label="global model used" headers="d23316e74">No</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="feature" headers="d23316e65">Agent Action: Get Personalized Context</td>
        <td class="slds-cell-wrap" data-label="Customer data and salesforce objects used" headers="d23316e68">Data graphs and related objects</td>
        <td class="slds-cell-wrap" data-label="generative ai model used" headers="d23316e71">Yes</td>
        <td class="slds-cell-wrap" data-label="global model used" headers="d23316e74">No</td>
      </tr>
    </tbody></table>

#### See Also

- [_Salesforce Help:_ Personalization: Get Recommendations](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_persnl_get_personalized_recommendations.htm&language=en_US)
- [_Salesforce Help:_ Personalization: Understand User Intent](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_persnl_understand_user_intent.htm&language=en_US)
- [_Salesforce Help:_ Personalization: Get Context](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_personalization_get_context.htm&language=en_US)