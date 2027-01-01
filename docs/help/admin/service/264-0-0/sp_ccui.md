---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2083610e26be55451e74b2dcf39d92e9605789be01655224a45216526d46d00d
title: Case Catch-Up & Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/sp_ccui.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.sp_ccui.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 552e75609455c79b66c0eddff8192dcd2bee7dc9d9a84f42d39bdf659f5ab89c
description: Case Catch-Up & Insights gives service reps instant customer and case context with AI-generated summaries of the customer engagement, associated account, sentiment, and case health score.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Case Catch-Up & Insights

Case Catch-Up & Insights gives service reps instant customer and case context with AI-generated summaries of the customer engagement, associated account, sentiment, and case health score.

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
            <a name="sp_ccui__image_scz_pgf_5cc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="sp_ccui__image_scz_pgf_5cc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span> This article applies to:
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Service Assistant for Case</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/resources-global/_corporate/images/crossmark.png" alt="X icon"></span> This article doesn't apply to:
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Service Assistant for Messaging and Voice</td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_note.png)

Note This section provides reference guidance for Case Catch-Up & Insights. Setup guidance is provided in [Set Up Case Catch-Up & Insights (Optional)](https://help.salesforce.com/s/articleView?id=service.sp_ccui_setup.htm&release=264.0.0&type=5 "Turn on the Case Catch-Up & Insights capability in the Service Assistant Setup page and then activate and configure each insight's associated prompt template.").

- [Meet the Capability](https://help.salesforce.com/s/articleView?id=service.sp_ccui.htm&release=264.0.0&type=5)
- [Activation and Setup Overview](https://help.salesforce.com/s/articleView?id=service.sp_ccui.htm&release=264.0.0&type=5)
- [License and Permissions Requirements](https://help.salesforce.com/s/articleView?id=service.sp_ccui.htm&release=264.0.0&type=5)
- [Considerations for Case Catch-Up & Insights](https://help.salesforce.com/s/articleView?id=service.sp_ccui.htm&release=264.0.0&type=5)

## Meet the Capability

Case Catch-Up & Insights is a capability of Service Assistant that gives service reps a 360-degree view of the customer and the case. The capability shows as a card in the Service Assistant component, with four sections that correspond to specific insights: Engagement Summary, Opening Sentiment, Account Summary, and Analytics.

![Case Catch-Up & Insights shown in the Service Assistant component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_case_insights.png)

Each insight is generated from a customizable prompt template that you activate in Prompt Builder. This table summarizes each insight, its data source, and its associated prompt template. For full template details, review the [Prompt Template Reference](https://help.salesforce.com/s/articleView?id=service.sp_ccui_pt.htm&type=5&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66448e151">Insight</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66448e154">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66448e157">Data Source</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66448e160">Associated Prompt Template</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Insight" class="slds-cell-wrap" style="vertical-align:top;" headers="d66448e151 ">Engagement Summary</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d66448e154 ">A summary of the customer's intent, the case, and any relevant interaction
              history so reps can quickly understand why the customer is reaching out.</td>

            <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d66448e157 ">The default data sources are the Case subject and description. You can edit the
              prompt template to add more data.</td>

            <td data-label="Associated Prompt Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d66448e160 ">
              <ul>
                <li>Template Name: Summarize Case Engagement</li>

                <li>Template Type: Record Summary</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insight" class="slds-cell-wrap" style="vertical-align:top;" headers="d66448e151 ">Opening Sentiment</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d66448e154 ">The customer's sentiment at the time the case was opened.</td>

            <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d66448e157 "><a href="https://help.salesforce.com/s/articleView?id=service.concept_cxi_setup.htm&amp;type=5&amp;language=en_US" target="_blank">Customer Signals Intelligence</a>
            </td>

            <td data-label="Associated Prompt Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d66448e160 ">None. The sentiment value is generated directly from Customer Signals
              Intelligence, which must be turned on and configured to use the insight. See next
              section.</td>

          </tr>
          <tr class="">
            <td data-label="Insight" class="slds-cell-wrap" style="vertical-align:top;" headers="d66448e151 ">Account Summary</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d66448e154 ">A summary of key customer identity information from the account associated with
              the case.</td>

            <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d66448e157 ">The default data sources are the Account name and description. You can edit the
              prompt template to add more data.</td>

            <td data-label="Associated Prompt Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d66448e160 ">
              <ul>
                <li>Template Name: Summarize Related Account</li>

                <li>Template Type: Account Summary</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insight" class="slds-cell-wrap" style="vertical-align:top;" headers="d66448e151 ">Analytics</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d66448e154 ">An overall case health score (0 to 100) based on case age, reopens, escalations,
              SLA status, and customer sentiment.</td>

            <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d66448e157 ">
              <p>The score is based on ranking of several metrics.</p>
              <ul>
                <li>Case data metrics, like case age.</li>

                <li>Metrics for meeting service level agreements.</li>

                <li>Metrics on the customer's sentiment.</li>

              </ul>
            </td>

            <td data-label="Associated Prompt Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d66448e160 ">
              <ul>
                <li>Template Name: Calculate Case Health Score</li>

                <li>Template Type: Case Health Score</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Activation and Setup Overview

Case Catch-Up & Insights works as a standalone capability within Service Assistant. You don't need to complete the general Service Assistant setup, including creating an agent or turning on a plan type. The only requirements for activating the capability are that:

- Service Assistant for Case is turned on from the Service Assistant Setup page.
- The Service Assistant Lightning web component is added to the case record page.

When the requirements are met, you turn on Case Catch-Up & Insights from the Case tab of the Service Assistant Setup page. After you turn on the capability, the page lists all insights and lets you choose which ones to activate.

![Case Catch-Up & Insights Setup page section](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_case_insights_setup_page.png)

Each insight on the Setup page includes a link to its prompt template in Prompt Builder, where you activate and optionally modify the prompt to fit your business requirements. For details on each template's configuration, see [Prompt Template Reference](https://help.salesforce.com/s/articleView?id=service.sp_ccui_pt.htm&type=5&language=en_US).

The Engagement Summary and Account Summary insights are ready to use right away once you activate their prompt templates. The Opening Sentiment and Analytics insights have specific feature dependencies that you must set up.

- Opening Sentiment requires [Customer Signals Intelligence](https://help.salesforce.com/s/articleView?id=service.concept_cxi_setup.htm&type=5&language=en_US) to surface the sentiment value directly in the card. If the feature isn't set up, the insight is disabled on the Setup page.
- Analytics requires [Customer Signals Intelligence](https://help.salesforce.com/s/articleView?id=service.concept_cxi_setup.htm&type=5&language=en_US) and [Service Level Agreements](https://help.salesforce.com/s/articleView?language=en_US&id=service.support_service_level_agreements.htm&type=5) to include customer sentiment and SLA data in the health score. If either feature isn't set up, the health score is calculated using only the case data metrics defined in the prompt.

## License and Permissions Requirements

Case Catch-Up & Insights requires these licenses.

- Agentforce for Service or Agentforce 1 licenses.
- Service Planner Add-On license.
- Service Assistant Adaptive Experience Add-On license.

If you have an Einstein for Service license or only the Service Planner Add-On license, contact your Salesforce account executive.

These permissions provide access to the card, and to the Engagement Summary, Account Summary, and Analytics insights. To include Opening Sentiment in the card, you need Customer Signals Intelligence configured, and your users need access to that feature.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66448e357">Persona</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66448e360">User License</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66448e363">Required Permissions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d66448e357 ">Service Assistant Admin</td>

            <td data-label="User License" class="slds-cell-wrap" style="vertical-align:top;" headers="d66448e360 ">Salesforce</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d66448e363 ">
              <ul>
                <li>Service Planner Builder</li>

                <li>Prompt Template Manager</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d66448e357 ">Service Rep</td>

            <td data-label="User License" class="slds-cell-wrap" style="vertical-align:top;" headers="d66448e360 ">Salesforce</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d66448e363 ">
              <ul>
                <li>Service Planner User</li>

                <li>Prompt Template User</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d66448e357 ">ServicePlanner User (the agent user)</td>

            <td data-label="User License" class="slds-cell-wrap" style="vertical-align:top;" headers="d66448e360 ">Einstein Agent</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d66448e363 ">None</td>

          </tr>
        </tbody>
      </table>

## Considerations for Case Catch-Up & Insights

General considerations

- Data 360 isn't required for feature use.
- Flex credits aren't drawn down for feature use.
- Translation isn't supported. The card only shows in English.
- The Opening Sentiment capability is disabled in the Service Assistant Setup page if you don't have the feature turned on and set up. See [Customer Signals Intelligence](https://help.salesforce.com/s/articleView?id=service.concept_cxi_setup.htm&type=5&language=en_US).
- Case Catch-Up & Insights is supported with guidance and dynamic service plans.

Card generation and refresh

- The card is generated only once when a new case is created. Existing cases won’t show the card or the card shows an “Error loading insights” message in the component.
- The card generates automatically. Service reps don't need to take any action in the Service Assistant component. Generation can take up to a minute and there’s no status indicator that signifies the card is generation. Service reps see a static component until the card shows.
- The card always presents the sections in the same order: Engagement Summary, Opening Sentiment, Account Summary, and Analytics. The order isn't configurable.
- The card is generated only once when a service rep opens the case for the first time.
- After it's generated, the card is saved permanently in the component and remains visible to any service rep who later opens the case, if they have the Service Planner User permission set.
- The card doesn't refresh after it's generated.
    - Updated data: If the data referenced by the prompt template changes after the card is generated, the card still shows the original data.
    - Newly added data: If data is added to the case after the card is generated (for example, an account is associated later), the new data isn't included in the card.
    - Updated prompt templates: If you modify the prompt template after the card is generated, the changes don't apply to existing cards.

Data inclusion

- All data included in the Engagement Summary and Account Summary insights is visible to all service reps with the Service Planner User permission set.
- The data included in the Opening Sentiment and Analytics insights depends on the permissions of the rep when the card is first generated.
    - If the rep has access to Customer Signals Intelligence and Service Level Agreements, the Opening Sentiment and Analytics insights include data from those features. After that, anyone viewing the case record can see all data in the card.
    - If the rep doesn't have access to Customer Signals Intelligence and Service Level Agreements, the Opening Sentiment insight isn't shown. The Analytics health score is calculated using only the case data metrics defined in the prompt, such as days open and number of escalations.
    - The card's content is locked at the time of generation. The same content is shown to every rep who later opens the case, regardless of their individual access. If the first rep didn't have access to Customer Signals Intelligence or Service Level Agreements, the omitted data isn't added later when a rep with access opens the case.

#### See Also

- [_Salesforce Help_: Case Catch-Up & Insights Prompt Templates](https://help.salesforce.com/s/articleView?id=service.sp_ccui_pt.htm&language=en_US)