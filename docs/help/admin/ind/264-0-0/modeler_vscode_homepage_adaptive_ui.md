---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 97b4561e7f2a7808bc5a36848c577803eaa8239b22b1a95e16564caef9058c50
title: Home Page (Adaptive UI)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_homepage_adaptive_ui.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_homepage_adaptive_ui.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2113575c78784a8bafe813fa61f75a78b5a3d406f3b576db1821bf4749e06bdd
description: A Home page is a UI component composed of customizable cards that serves as the modern mobile home base in Adaptive UI. It displays key information in a condensed format, featuring a header with branding, schedules, date navigation, and quick action buttons (Refresh, Sync, Agentforce, Add Visit, and Calendar View), alongside a navigation menu icon for global navigation. Use these components to customize a landing page or add new cards to the landing page or store cockpit screen.
products:
  - Consumer Goods
release: "264"
---
# Home Page (Adaptive UI)

A Home page is a UI component composed of customizable cards that serves as the modern mobile home base in Adaptive UI. It displays key information in a condensed format, featuring a header with branding, schedules, date navigation, and quick action buttons (Refresh, Sync, Agentforce, Add Visit, and Calendar View), alongside a navigation menu icon for global navigation. Use these components to customize a landing page or add new cards to the landing page or store cockpit screen.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

![Visit map with filters and store locations.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/1_LandingPage_2.png)

- **[HeaderLine Control](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_headerline_adaptive_ui.htm&release=264.0.0&type=5)**  
    The HeaderLine component is a unified action bar in Adaptive UI. It hosts multiple types of action controls such as CalendarNavigation, SectionToggleButton, ImageButton, ButtonGroup, Dropdown, and MenuItems.
- **[PageHeader Component](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_pageheader_adaptive_ui.htm&release=264.0.0&type=5)**  
    The PageHeader is the primary navigational and status bar in the Consumer Goods Cloud offline mobile app. It displays page titles, navigation triggers (burger menu or back button), a global sync button, the Agentforce button, and header-level dropdowns or guided flows to streamline app navigation and execution.
- **[CardContainer Control](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_cardcontainer_adaptive_ui.htm&release=264.0.0&type=5)**  
    The CardContainer encapsulates UI elements such as action bars, link bars, events, and UI plug-ins—in the Consumer Goods offline mobile app in the Adaptive UI. Existing <CardContainer> configurations render automatically in the updated UX style without contract changes.