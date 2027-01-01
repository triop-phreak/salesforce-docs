---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: edfea9e9bfe3377a31c43ed84a85b5b22e697aa017919a1b1f2854a4651fa5c3
title: Personalize Paths Element
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_personalize_paths.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_personalize_paths.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8db0d133958c1cc8776186e7c094e6bca83446fb8e7ffc267b7ea619357b88a9
description: Send each audience member to the path where they're most likely to meet your conversion goal. The system continuously learns from real conversion outcomes and predicts which path performs best for each audience member. Personalize Paths is available in automation event-triggered flows and segment flows.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Personalize Paths Element

Send each audience member to the path where they're most likely to meet your conversion goal. The system continuously learns from real conversion outcomes and predicts which path performs best for each audience member. Personalize Paths is available in automation event-triggered flows and segment flows.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions with Marketing Cloud <strong class="uicontrol">Advanced</strong> Edition, and in <strong class="uicontrol">Starter</strong> and <strong class="uicontrol">Pro Suite</strong> Editions. Your edition determines the options that you have.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note Flow Builder remembers your expand and collapse preferences for this element on the canvas. Your view is stored locally in your browser and persists between sessions on the same browser; this setting is specific to you and does not affect the view of other users. However, if you clear your browser's cookies and other site data, or switch to a different browser, your preferences reset to the default expanded view. Clearing cached images or files doesn't affect this setting.

## Prerequisites

To add the Personalize Paths element to a flow, the user requires:

- Either the Marketing Cloud Manager or Marketing Cloud Admin permission set
- The Add Personalize Paths Element to Flows permission

The Personalize Paths element also requires that you set up personalization features. For detailed instructions, see [Set Up Personalization Features in Marketing Cloud Next](https://help.salesforce.com/s/articleView?id=mktg.mktg_data_graph_setup.htm&language=en_US).

## Considerations

- Personalize Paths requires a Send Email Message element in each path when your Performance Metric is an email metric, so it can evaluate that path's performance.
- Personalize Paths includes only element-level metrics on the Analytics tab. Run history and links to experiment details, available for Path Experiment, aren't available for Personalize Paths.

## Configure Personalization

Personalize Paths sends each audience member to a path based on your personalization settings and available paths. Use up to 10 paths in the Personalize Paths element.

The Performance Metric and optional engagement signals set your conversion goal. For example, select email opens as your Performance Metric to send audience members to the path where they're most likely to open emails. Add click-through on a specific link as an engagement signal to further refine path selection toward audience members who not only open the email, but also click that link.

![Personalize Paths element configuration](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_element_personalize_paths_config.png)

 
| Field | Description |
| --- | --- |
| **Performance Metric** | The out-of-the-box metric or custom engagement signal that measures conversion success for this element. |
| **Engagement Signal(s)** | More engagement signals, selected from the Event Library, that inform path selection along with the Performance Metric. |
| **Target Conversion Period** | The duration between an audience member entering the flow and completing the conversion event. |
| **End Date** | The date when personalization stops running. Personalize Paths uses the end date to configure personalization training. For details, see the Personalization Method section. |

## Configure Paths

Personalize Paths sends each audience member to a path based on personalized optimization rather than a fixed split.

 
| Field | Description |
| --- | --- |
| **Path Label** | The path's display name. |
| **Path API Name** | The path's unique API name, generated automatically based on the label. The requirement for uniqueness applies only to elements within the current flow. Two elements can have the same API name, provided they're used in different flows. An API name can include underscores and alphanumeric characters without spaces. It must begin with a letter and can’t end with an underscore. It also can’t have two consecutive underscores. |
| **Description** | A description of the path, for your own reference. |

## Personalization Method

Personalize Paths uses Salesforce Personalization to select each audience member's path. Learn more about how Salesforce Personalization generates recommendations in [Salesforce Personalization](https://help.salesforce.com/s/articleView?id=mktg.mc_persnl.htm&language=en_US).

Personalize Paths uses your end date to sort audience members into batches, so it can optimize path selection over time. For example, say you have 100 audience members and an end date 4 weeks from today. With a Target Conversion Period of 1 week, Personalize Paths sorts audience members into approximately 4 batches of 25. Personalize Paths processes audience members who enter after this initial distribution as they arrive.

#### See Also

- [Set Up Personalization Features in Marketing Cloud Next](https://help.salesforce.com/s/articleView?id=mktg.mktg_data_graph_setup.htm&type=5&language=en_US)
- [Salesforce Personalization](https://help.salesforce.com/s/articleView?id=mktg.mc_persnl.htm&type=5&language=en_US)
- [Turn On Einstein Metrics Guard for Unified Messaging](https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_einstein_metrics_guard.htm&type=5&language=en_US)
- [Email Client Privacy Metrics in Marketing Cloud Engagement Einstein](https://help.salesforce.com/s/articleView?id=mktg.mc_anb_mpp_overview.htm&type=5&language=en_US)