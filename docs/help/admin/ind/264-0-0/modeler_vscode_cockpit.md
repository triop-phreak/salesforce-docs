---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1e6e9d7c6c74c1418f1c3f2b52dc3e0e254344dccb1acd9b51125fcc0f6bdcf6
title: Cockpit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_cockpit.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_cockpit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f0f50e2dc11f184539ca5011325154fed3b006e71f706c816a8eede55f3be795
description: A cockpit is a UI component that comprises a combination of customizable cards. The cockpit displays relevant information in a condensed format. Use the components and sections to modify or customize a cockpit or add a custom cockpit in the CG Cloud offline mobile app. For example, you can add a custom cockpit or new cards to the Your Day or store cockpit screen.
products:
  - Consumer Goods
release: "264"
---
# Cockpit

A cockpit is a UI component that comprises a combination of customizable cards. The cockpit displays relevant information in a condensed format. Use the components and sections to modify or customize a cockpit or add a custom cockpit in the CG Cloud offline mobile app. For example, you can add a custom cockpit or new cards to the Your Day or store cockpit screen.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in Performance, Unlimited, and Enterprise Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

- **[Card Container](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_cockpit_card_container.htm&release=264.0.0&type=5)**  
    The card container contains components such as an action bar, a link bar, and UI plug-ins.
- **[Model Cockpits in the UI Contract](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_cockpit_ui_model_cockpit.htm&release=264.0.0&type=5)**  
    Use the card area pattern card in a UI contract of cockpits to model cockpits. The card area arranges the card containers by dividing the available area into columns. Use the card area pattern with the Card Container control.
- **[Banner and BannerFilter Controls](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_cockpit_ui_contract_banner_control.htm&release=264.0.0&type=5)**  
    Use the Banner control to create a banner and banner filter for the pages of the Consumer Goods Cloud offline mobile app. You can use the BannerFilter control to filter the banners based on the defined search criteria. The Banner control is available in the UI contracts as a subnode following the Page node.
- **[HeaderLine Control](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_cockpit_ui_headline_control.htm&release=264.0.0&type=5)**  
    Use the HeaderLine control to create a section following the page header on the cockpit screen.
- **[Logout in Cockpit](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_cockpit_logout_feature.htm&release=264.0.0&type=5)**  
    Use the `logout()` and `changePasswordAsync()` methods to trigger the logout and change password functionality in the Consumer Goods Cloud offline mobile app.
- **[Images in Lists for Cockpit](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_cockpit_ui_contract_enabling_image_lists_for_cockpit.htm&release=264.0.0&type=5)**  
    Consumer Goods Cloud Mobile App Framework displays images as attachments and as part of a row in lists.
- **[Automatic Refresh of Card](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_cockpit_auto_refresh_content_card_container.htm&release=264.0.0&type=5)**  
    The auto refresh feature in Consumer Goods Cloud Mobile App Framework refreshes the content of a subscribed card container at specified intervals. You enable it using the onAutoReload card event in the card container. You can subscribe up to three cards.
- **[Partial Refresh](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_cockpit_partial_refresh_cards.htm&release=264.0.0&type=5)**  
    Partial refresh updates a single card and the card’s dependent cards after an action, such as Add, Delete, or Cancel, is performed on a mobile device. The LOAD entry action performs the refresh.