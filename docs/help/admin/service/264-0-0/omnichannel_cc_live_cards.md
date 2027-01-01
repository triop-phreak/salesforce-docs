---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 64b87a6b9f51c500591935bdbe4a9742a6c0be70b5737b30dcdeb78726f6731d
title: Monitor Contact Center KPIs with Live Cards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/omnichannel_cc_live_cards.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.omnichannel_cc_live_cards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c512a15a60c0bd61a6cd303ede98699ed5c2ccb15b7116f201e09627cbe417f0
description: Live Cards are Lightning App Builder components that display real-time and historical Omni-Channel key performance indicators (KPIs).
products:
  - Service Cloud
release: "264"
---
# Monitor Contact Center KPIs with Live Cards

Live Cards are Lightning App Builder components that display real-time and historical Omni-Channel key performance indicators (KPIs).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note This feature is available with Enhanced Omni-Channel only.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d45302e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45302e60 ">To configure pages in the Lightning App Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45302e60 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45302e60 ">To access Command Center for Service V2:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45302e60 ">
              <p>Command Center for Service</p>
              <p style="margin-bottom:0;">Access Command Center for Service
                V2</p>
            </td>

          </tr>
        </tbody>
      </table>

Live Cards are Lightning App Builder components that display real-time and historical Omni-Channel key performance indicators (KPIs).

Before you begin, verify that your organization has Enhanced Omni-Channel and Command Center for Service V2 enabled, and that users have the Access Command Center for Service V2 permission assigned.

**Set Up a Live Card**

1. From Setup, enter Lightning App Builder in the Quick Find box, then select **Lightning App Builder**.
2. Create a custom page using Command Center page type or clone a page using the out-of-the-box Command Center for Service V2 template.
3. In the left-hand component panel, select **Live Card**.
4. Drag the Live Card component onto the canvas layout.
5. With the component selected, configure the following properties in the configuration panel on the right:
    
    - **Card Type:** Select the type of card based on what you want to display. These are the different card types available depending on your use case.
        - **OmniChannelMetricCard**: Display one metric value and optional comparison. Use for quick status checks. Supports Value visualization only.
        - **OmniChannelBreakdownCard**: Compare metrics across dimensions such as queues, reps, skills, channels. Use for comparisons. Supports Bar Chart, Stacked Bar Chart, and Donut Chart visualizations.
        - **OmniChannelMultiSeriesCard**: Display metric trends over time. Use for trend analysis or pattern identification. Supports Timeseries Chart and Multi-Timeseries Chart visualizations. Available for historic metrics.
    - **Metric:** Select an Omni-Channel KPI to display (such as Handle Time, Wait Time, Active Work Volume, or SLA Compliance).
    - **Title:** Enter a custom label for your supervisors to see.
    - **Timeframe:** Select the calculation window. For real time data, select **Current**. For historical metrics, select **Last 15 Minutes**, **Last Hour**, **Last 8 Hours**, or **Last 24 Hours**.
    - **Visualization:** Select how the data renders. This property is only available when using the OmniSupervisorBreakdownCard card type.
6. Click **Save**, then activate the page and assign it to the appropriate supervisor Public Group or Profile, or app of your choice.

**Filter and Adjust Metrics**

Supervisors can adjust cards dynamically to isolate critical team metrics. All filter states persist and save automatically across sessions until manually cleared. If applicable, the metrics are based on the service reps, queues, and skills selected in the associated [supervisor configuration](https://help.salesforce.com/s/articleView?id=service.omnichannel_create_supervisor_configuration.htm&language=en_US).

Filters follow this logic:

- **Within a single filter type (OR):** When you select multiple options within the same filter, for example, two or more Skills, the card shows work that matches any of those selections. For example, selecting Skill A and Skill B returns work routed via Skill A or Skill B.
- **Across different filter types (AND):** When you make selections across different filter types, for example, selecting a Skill and a Rep, the card narrows results to work that satisfies all of the active filter groups. For example, selecting Skill A and Rep 1 returns work that is routed to Rep 1 via Skill A.

To isolate specific records, click the filter icon on a card and select your criteria:

- **Queue(s):** Show data for one or more specific work queues.
- **Skill(s):** Filter by skill(s) assigned to work items.
- **Channel(s):** Filter by specific [service channels](https://help.salesforce.com/s/articleView?id=service.service_presence_create_service_channel.htm&language=en_US) configured in your org.
- **Service Rep(s):** Target data to one or more specific agents.
- **Service Rep Type:** Filter by metrics based on only AI-owned or human-owned work.
- **Team(s):** Filter by one or more teams (Public Groups) selected in your Supervisor Configurations.

To reset your filters to the administrator's original layout configuration, clear the selected filters.

- **[Omni-Channel Metrics Available in Live Card](https://help.salesforce.com/s/articleView?id=service.omnichannel_cc_live_card_metrics.htm&release=264.0.0&type=5)**  
    Omni-Channel metric options for Live Card Lightning App Builder component.