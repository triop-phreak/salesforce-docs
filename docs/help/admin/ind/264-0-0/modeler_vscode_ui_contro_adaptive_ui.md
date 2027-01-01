---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8232f3c848fc400ac902d60661263fddf1f88f8cab1467cea31dffc687a6081c
title: UI Controls (Adaptive UI)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_ui_contro_adaptive_ui.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_ui_contro_adaptive_ui.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 38340b783f672732c50d34d674aaf3225c600cc4129d0dc7ed6cdad2eb8d8c8e
description: A UI control is any interface component displayed to the user that includes a range from simple labels to complex map or camera controls. Adaptive UI controls are specifically optimized for mobile touch interactions, offering dynamic layouts, collapsible sections, and touch-first responsive design.
products:
  - Consumer Goods
release: "264"
---
# UI Controls (Adaptive UI)

A UI control is any interface component displayed to the user that includes a range from simple labels to complex map or camera controls. Adaptive UI controls are specifically optimized for mobile touch interactions, offering dynamic layouts, collapsible sections, and touch-first responsive design.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

The UI description contracts map technical events to logical events handled by the UI controller or application flow controller. There are two subtypes of UI controls: Containers and Components. Containers hold other containers or components, while components represent the lowest hierarchy level in the UI and are atomic in nature.

- **[AreaHeader Control](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_areaheader_adaptive_ui.htm&release=264.0.0&type=5)**  
    An AreaHeader control is an Adaptive UI header strip positioned at the top of detail content areas (such as the Customer Tasks detail pane). It provides a standardized top-level header row featuring a bold title label on the far left and right-aligned contextual primary action buttons directly above the form fields.
- **[ButtonGroup Control](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_buttongroup_adaptive_ui.htm&release=264.0.0&type=5)**  
    The ButtonGroup control wraps multiple ImageButton controls into a single pill-shaped container. Excess buttons exceeding the defined threshold automatically move into an overflow menu (⋮).
- **[CalendarControl](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_calendarcontrol_adaptive_ui.htm&release=264.0.0&type=5)**  
    The CalendarControl element provides an interactive calendar interface designed for date or time management and visit planning within Salesforce Consumer Goods Cloud.
- **[CalendarNavigation Control](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_calendarnavigation_adaptive_ui.htm&release=264.0.0&type=5)**  
    The CalendarNavigation control provides week range display, next/previous week toggles, a Today button, and a date-picker popover inside a HeaderLine.
- **[CockpitList Control](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_cockpitlist_adaptive_ui.htm&release=264.0.0&type=5)**  
    CockpitList renders dynamic dashboard visit lists, supporting primary single-tap actions alongside traditional row context menus.
- **[CompositeCardContent Control](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_compositecardcontent_adaptive_ui.htm&release=264.0.0&type=5)**  
    The CompositeCardContent in the adaptive UI is a container control that stacks one or more titled ContentSection blocks inside a single CardContainer. Each ContentSection hosts exactly one content control (CockpitList or NoDataMessage), allowing a single card to present multiple lists or display an empty-state message alongside active content.
- **[GroupElement Control](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_groupelement_adaptive_ui.htm&release=264.0.0&type=5)**  
    The GroupElement organizes individual form fields and input controls into structured visual groups. It supports compact read-only presentation, stacked editable layouts, and high-density two-column grids.
- **[GroupedList Control](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_groupedlist_adaptive_ui.htm&release=264.0.0&type=5)**  
    GroupedList manages list presentation, categorization, dynamic header counts, mandatory indicator prefixes, and row selection markers.
- **[ImageButton Control](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_imagebutton_adaptive_ui.htm&release=264.0.0&type=5)**  
    ImageButton is the primary action trigger in Adaptive UI. It features a pill-shaped layout with support for single-color monochrome SVG icons, localized text, and semantic color variants.
- **[InfoControl](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_infocontrol_adaptive_ui.htm&release=264.0.0&type=5)**  
    An InfoControl is a container component designed to display one or two information sections side-by-side inside a CardContainer, replacing information previously shown in the Card Header. Each section (InfoItem) can feature an icon, primary text, secondary text, and up to three action buttons.
- **[KPIBar Control](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_kpibar_adaptive_ui.htm&release=264.0.0&type=5)**  
    KPIBar is a standalone Adaptive UI strip displaying up to four key metrics. Positioned at the page level between the page header and the first content section, it highlights critical figures without requiring a welcome card container.
- **[MediaControl](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_mediacontrol_adaptive_ui.htm&release=264.0.0&type=5)**  
    A MediaControl is available in GroupElement control as a child control with one occurrence in the Adaptive UI.
- **[MediaListControl](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_medialistcontrol_adaptive_ui.htm&release=264.0.0&type=5)**  
    The MediaListControl displays categorized galleries for images, videos, and documents bound to a media collection. It automatically groups media into collapsible sections with item counts and thumbnail grids.
- **[MediaNavigationControl](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_medianavigationcontrol_adaptive_ui.htm&release=264.0.0&type=5)**  
    MediaNavigationControl is a full-screen image and video viewer component providing pinch-to-zoom, horizontal swipe, and carousel navigation across media items.
- **[PageFooter Control](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_pagefooter_adaptive_ui.htm&release=264.0.0&type=5)**  
    The PageFooter is an action and progress footer control designed for workflows requiring persistent actions and step indicators after the page body (for example, checkout flows, wizards, order confirmation).
- **[NavigationMenuContainer and NavigationMenuItem Control](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_navigationmenucontainer_adaptive_ui.htm&release=264.0.0&type=5)**  
    The NavigationMenuContainer defines the slide-out navigation sidebar, supporting primary module links, collapsible external link sections, and docked footer utilities.
- **[ScopedNotification Control](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_scopednotification_adaptive_ui.htm&release=264.0.0&type=5)**  
    The ScopedNotification control is an inline, read-only notification banner for Adaptive UI. It presents a single message accompanied by a semantic icon across five distinct variants, rendering either above a card header inside a CardContainer or above the body content in a SingleSectionDialogPage.
- **[SectionToggleButton Control](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_sectiontogglebutton_adaptive_ui.htm&release=264.0.0&type=5)**  
    The SectionToggleButton is an icon-only button placed inside a HeaderLine to expand or collapse a collapsible planning section or side panel on the page.
- **[ShareButton Control](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_sharebutton_adaptive_ui.htm&release=264.0.0&type=5)**  
    The ShareButton is a header action control designed to trigger native mobile operating system sharing directly from attachment viewers and detail headers (for example, Picture Taking Tags, Image or Video Navigation Viewer).
- **[SortOptions Control](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_sortoptions_adaptive_ui.htm&release=264.0.0&type=5)**  
    The SortOptions is an Adaptive UI-styled list-header control. It renders an interactive trigger that opens a flyout menu containing configurable sort criteria. It pairs with GroupedList and IndexBar on lookup, master-detail, and selection screens.
- **[StepIndicator Control](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_stepindicator_adaptive_ui.htm&release=264.0.0&type=5)**  
    The StepIndicator is a progress indicator control designed for multi-step flows such as wizards, checkouts, and order confirmations. It renders a horizontal step strip with completed, active, and upcoming visual states, exposing full accessibility semantics via an ARIA progressbar landmark.
- **[TextDisplay Control](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_textdisplay_adaptive_ui.htm&release=264.0.0&type=5)**  
    A TextDisplay is a read-only multiline text component designed to render uneditable text content inside structured containers such as CardContainer or dialog views like SingleSectionDialogPage.
- **[Welcome Control](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_welcome_adaptive_ui.htm&release=264.0.0&type=5)**  
    The welcome control is a header component designed for the Adaptive UI pages. It brings user identity, date navigation, and KPI metrics together into a single, responsive layout. This control replaces older header designs to create a unified experience.