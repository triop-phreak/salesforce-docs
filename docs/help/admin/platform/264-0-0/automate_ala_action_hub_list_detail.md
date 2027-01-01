---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 832455e9a0f2e469c73493026e9daeaeea4e0f5095e83fb0c56b98bb964bb05d
title: View and Search Invocable Actions (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_ala_action_hub_list_detail.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_ala_action_hub_list_detail.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 080abaeefd892687af40939f32f005fde6de67cd436e052ca6cdac022d92d21b
description: Quickly find standard and custom invocable actions used in Flow Builder. Agentforce Builder, and Prompt Builder by using the Action Hub tab in the Automation Lightning app. Search the list of actions or filter them by action type, and then select an action to review its details and identify where it’s used.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# View and Search Invocable Actions (Beta)

Quickly find standard and custom invocable actions used in Flow Builder. Agentforce Builder, and Prompt Builder by using the Action Hub tab in the Automation Lightning app. Search the list of actions or filter them by action type, and then select an action to review its details and identify where it’s used.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note This feature is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

To access the Automation Lightning app, select the process automation setting **Enable the Automation Lightning App**

## Search and Filter Invocable Actions

1. In the Automation Lightning app, select the **Action Hub** tab.
    
    The list view shows available actions based on your permissions.
2. To filter the list by action type, select an action type from the Action Type dropdown. You can also search for an action.
    
    ![Action Hub Tab in the Automation Lightning app](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/automate_ala_action_hub_tab.png)

## View Action Details

To view action information, activate at least one action.

1. In the Automation Lightning app, select the **Action Hub** tab.
2. Click a hyperlinked action name.
3. View details of the active action.
    
    The detail page includes the action's label, type, execution metrics in the last 14 days, REST API endpoint, and description, along with related list that shows where the action is used.
4. To view the action usage, click the **Usage** tab.
    
    The Usage tab shows action usage and indicates whether the action is used in Flow Builder, Agentforce Builder, and Prompt Builder.
    
    ![Action Hub Tab Details page in the Automation Lightning app](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_ala_action_hub_details_page.png)
5. To open the referenced item directly in its builder interface, click the hyperlinked name under Flow Builder, Agentforce Builder, or Prompt Builder.
6. To view the Input and Output parameters, click the **Parameters** tab.