---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6521fbcb59e4edb258df818ee42465ee6f25bd52f05d46ae4de434a50fe30098
title: Customize Record Alerts With FlexCards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/record_alerts_alertcard_flexcard.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.record_alerts_alertcard_flexcard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bbe0708035646fca57c136370346e833a6d1edf2f3c745371b296c98335a8010
description: Salesforce uses Omnistudio FlexCard components to display alerts on record pages. Customize your alert FlexCards to give users clickable actions that change based on the information on the card.
products:
  - Manufacturing
release: "264"
---
# Customize Record Alerts With FlexCards

Salesforce uses Omnistudio FlexCard components to display alerts on record pages. Customize your alert FlexCards to give users clickable actions that change based on the information on the card.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3625e42">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3625e42 ">To use FlexCards and Integration Procedures for <span>Record Alerts</span>:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3625e42 ">
              <p style="margin-bottom:0;">OmniStudio Admin permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

The FlexCard Designer is a declarative tool that makes it easy to build Lightning web components without code. You build a FlexCard by dragging elements onto its canvas. Creating UI components with FlexCards is all about sourcing the data and displaying and organizing the returned information in a meaningful way.

1. In the OmniStudio app, from the navigation bar, select **OmniStudio FlexCards**.
2. Click a component to customize it.
    
    ![Record alert flex card](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-record_alerts-264-0-0-production-enus/6a47dcc1-7428-40ee-ac0e-477f5d751dd1/record_alerts/images/record_alerts_flexcard_designer.png)
    
    Use these preconfigured cards as templates for your own alert cards:
    
    ServiceExcellenceAlertCard
    
    Parent component containing ServiceExcellenceSingleAlert and ServiceExcellenceGroupedAlert configuration.
    
    ServiceExcellenceGenericAlertCard
    
    Parent component containing ServiceExcellenceSingleAlert configuration.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-record_alerts-264-0-0-production-enus/6a47dcc1-7428-40ee-ac0e-477f5d751dd1/images/icon_tip.png)
    
    Tip The ServiceExcellenceGenericAlertCard doesn’t aggregate child alerts. Use this card if you don’t need aggregation. Setup is quicker and easier because you don’t have to define the properties related to aggregation.
    
    Mix and match these configurations to customize your alert cards:
    
    ServiceExcellenceSingleAlert
    
    Customize the design of one alert.
    
    ServiceExcellenceGroupedAlert
    
    Customize the design of aggregated alerts.
    
    ServiceExcellenceSnoozeFlyout
    
    Customize the SnoozeFlyout action. For example, update the text in the window.
    
    ServiceExcellenceDismissFlyout
    
    Customize the DismissFlyout action. For example, update the text in the window.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-record_alerts-264-0-0-production-enus/6a47dcc1-7428-40ee-ac0e-477f5d751dd1/images/icon_note.png)

Note Cloning, customizing, and editing of FlexCards and Integration Procedures aren't supported in Summer '22.

#### See Also

- [_Salesforce Help_: FlexCard Designer](https://help.salesforce.com/s/articleView?id=xcloud.os_flexcard_designer_24495.htm&type=5&language=en_US)
- [_Salesforce Help_: Create Custom CSS Within the FlexCard Designer](https://help.salesforce.com/s/articleView?id=xcloud.os_create_custom_css_within_the_flexcard_designer_39784.htm&type=5&language=en_US)