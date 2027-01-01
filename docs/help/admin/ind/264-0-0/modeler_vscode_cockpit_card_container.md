---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5fa2b9d1baa8d8f1a5c561c92e038bc94a895c8dd98f14f3f69104fbacb87f85
title: Card Container
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_cockpit_card_container.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_cockpit_card_container.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8a052af91a3b44dbbbc9ed1fd589064dcb4f5ac456b1a833b10828f6069f1677
description: The card container contains components such as an action bar, a link bar, and UI plug-ins.
products:
  - Consumer Goods
release: "264"
---
# Card Container

The card container contains components such as an action bar, a link bar, and UI plug-ins.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in Performance, Unlimited, and Enterprise Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

CardContainer is a UI element that holds the attributes, bindings, events, subelements, edit and access rights, and styling.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_note.png)

Note

To experience the adaptive version of this feature, see [CardContainer Control](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_cardcontainer_adaptive_ui.htm&release=264.0.0&type=5 "The CardContainer encapsulates UI elements such as action bars, link bars, events, and UI plug-ins—in the Consumer Goods offline mobile app in the Adaptive UI. Existing <CardContainer> configurations render automatically in the updated UX style without contract changes.").

![Sample card container](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/modeler_vscode_cockpit_cardcontainer.png)

The user cockpit in the Consumer Goods offline mobile app is actually a collection of cards and each card holds relevant information. You can customize the cockpit layout to add custom cards and also customize the individual cards as required by business.

The CardContainer root contains the unique name of the control and is required. Some child nodes for CardContainer controls are:

- ActionBar
- LinkBar
- Events
- UIPlugIn
- CardList

Here’s a sample code for a CardContainer control:

```
<CardContainer name="CardContainer2" loadPriority="1">
   <Bindings>
      <Binding type="Visible" target="Visible" call="ProcessContext::boCard1.isCardVisible"/>
      <Binding target="IsReadyToLoad" type="Text" binding="ProcessContext::boCard1.dataLoaded2" bindingMode="ONE_WAY"  />
   </Bindings>
       <Events>
              <LoadContainerData event = "loadContainer2Data"/>
       </Events>     
       <UIPlugin name="FWCardTwoUiPlugin">
   <Bindings>
   </Bindings>
        <Events />
           </UIPlugin>
 </CardContainer>
```

The width of a card container element depends on the area available on the screen and the number of columns to be displayed.

The width and height of the card container element is calculated using the formula:

- Column width in percentage = 100/number of columns
- Height = Sum of the heights of its children

- **[CockpitMap Control](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_cockpit_map.htm&release=264.0.0&type=5)**  
    Define a CockpitMap in the UI contract to display maps in a card container.
- **[CardEventSubscription Control](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_cockpit_card_event_subscription.htm&release=264.0.0&type=5)**  
    The CardEventSubscription control facilitates a card to subscribe to an event, such as the onDateChange event, which refreshes the card data automatically when data changes.
- **[Synchronization Transparency](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_cockpit_sync_transparency.htm&release=264.0.0&type=5)**  
    Use the SyncCardContainer control to view the latest synchronization status from the cockpit without having to navigate to the dashboard. You can also trigger a synchronization from within the cockpit with this control. This control is optional, and you can add it during customization.
- **[Sync Card Container](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_cockpit_sync_card_container.htm&release=264.0.0&type=5)**  
    Use the SyncCardContainer control to initiate the synchronization process manually from within the cockpit without navigating to the dashboard.
- **[CockpitSections Control](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_cockpit_section.htm&release=264.0.0&type=5)**  
    Define a CockpitMap in the UI contract to add maps in CardContainer. Use the CockpitSections control to replace the primitive UIPlugins with the Framework controls. You can use the CockpitSections control as a snippet or a tag in the CardContainer control and the GoogleMapDetails element.
- **[Store Cockpit Section](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_cockpit_store_cockpit_section.htm&release=264.0.0&type=5)**  
    The CockpitSections control in the Consumer Goods Cloud offline mobile app framework defines cards in the cockpit. You can use the control in a CardContainer control or GoogleMapDetails element.