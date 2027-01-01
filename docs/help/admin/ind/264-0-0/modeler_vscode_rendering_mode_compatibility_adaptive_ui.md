---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9a5404844308cc9da07a454d085760b83f9d02cae1c00d320147c781ab71141d
title: Rendering Mode Compatibility and Control Catalog
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_rendering_mode_compatibility_adaptive_ui.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_rendering_mode_compatibility_adaptive_ui.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3c207ec003c8155a69b16b9373dc5709a28ead317e404e5842188e6414b6dc61
description: This catalog outlines rendering behavior, schema prerequisites, and visual changes across Legacy, Compatibility, and Adaptive UI modes. Use this reference to verify control availability when upgrading UI contracts.
products:
  - Consumer Goods
release: "264"
---
# Rendering Mode Compatibility and Control Catalog

This catalog outlines rendering behavior, schema prerequisites, and visual changes across Legacy, Compatibility, and Adaptive UI modes. Use this reference to verify control availability when upgrading UI contracts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d47264e58">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d47264e58 ">To configure rendering modes:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d47264e58 ">Developer, Customizer</td>

        </tr>
      </tbody>
    </table>

Use this reference catalog to verify control availability across Classic UI and Adaptive UI modes, along with their compatibility status during UI contract upgrades.

   
| Control | Classic UI | Adaptive UI | Compatibility Status |
| --- | --- | --- | --- |
| [AreaHeader Control](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_areaheader_adaptive_ui.htm&release=264.0.0&type=5 "An AreaHeader control is an Adaptive UI header strip positioned at the top of detail content areas (such as the Customer Tasks detail pane). It provides a standardized top-level header row featuring a bold title label on the far left and right-aligned contextual primary action buttons directly above the form fields.") | No | Yes | Requires schemaVersion="2.0" |
| [ButtonGroup Control](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_buttongroup_adaptive_ui.htm&release=264.0.0&type=5 "The ButtonGroup control wraps multiple ImageButton controls into a single pill-shaped container. Excess buttons exceeding the defined threshold automatically move into an overflow menu (⋮).") | No | Yes | Requires schemaVersion="2.0" |
| [CalendarNavigation Control](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_calendarnavigation_adaptive_ui.htm&release=264.0.0&type=5 "The CalendarNavigation control provides week range display, next/previous week toggles, a Today button, and a date-picker popover inside a HeaderLine.") | No | Yes | Requires schemaVersion="2.0" |
| [CompositeCardContent Control](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_compositecardcontent_adaptive_ui.htm&release=264.0.0&type=5 "The CompositeCardContent in the adaptive UI is a container control that stacks one or more titled ContentSection blocks inside a single CardContainer. Each ContentSection hosts exactly one content control (CockpitList or NoDataMessage), allowing a single card to present multiple lists or display an empty-state message alongside active content.") | No | Yes | Requires schemaVersion="2.0" |
| GuidedFlow Control | No | Yes | Requires schemaVersion="2.0" |
| [InfoControl](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_infocontrol_adaptive_ui.htm&release=264.0.0&type=5 "An InfoControl is a container component designed to display one or two information sections side-by-side inside a CardContainer, replacing information previously shown in the Card Header. Each section (InfoItem) can feature an icon, primary text, secondary text, and up to three action buttons.") | No | Yes | Requires schemaVersion="2.0" |
| [KPIBar Control](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_kpibar_adaptive_ui.htm&release=264.0.0&type=5 "KPIBar is a standalone Adaptive UI strip displaying up to four key metrics. Positioned at the page level between the page header and the first content section, it highlights critical figures without requiring a welcome card container.") | No | Yes | Requires schemaVersion="2.0" |
| [MediaNavigationControl](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_medianavigationcontrol_adaptive_ui.htm&release=264.0.0&type=5 "MediaNavigationControl is a full-screen image and video viewer component providing pinch-to-zoom, horizontal swipe, and carousel navigation across media items.") | No | Yes | Requires schemaVersion="2.0" |
| [PageFooter Control](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_pagefooter_adaptive_ui.htm&release=264.0.0&type=5 "The PageFooter is an action and progress footer control designed for workflows requiring persistent actions and step indicators after the page body (for example, checkout flows, wizards, order confirmation).") | No | Yes | Requires schemaVersion="2.0" |
| PrimaryAction | No | Yes | Requires schemaVersion="2.0" |
| [RowHeader Component](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_rowheader_adaptive_ui.htm&release=264.0.0&type=5 "The RowHeader component organizes cards into collapsible sections in the Adaptive UI. When placed inside an Area, the framework groups all subsequent CardContainer elements under that section until the next RowHeader or the end of the Area.") | No | Yes | Requires schemaVersion="2.0" |
| [ScopedNotification Control](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_scopednotification_adaptive_ui.htm&release=264.0.0&type=5 "The ScopedNotification control is an inline, read-only notification banner for Adaptive UI. It presents a single message accompanied by a semantic icon across five distinct variants, rendering either above a card header inside a CardContainer or above the body content in a SingleSectionDialogPage.") | No | Yes | Requires schemaVersion="2.0" |
| [SectionToggleButton Control](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_sectiontogglebutton_adaptive_ui.htm&release=264.0.0&type=5 "The SectionToggleButton is an icon-only button placed inside a HeaderLine to expand or collapse a collapsible planning section or side panel on the page.") | No | Yes | Requires schemaVersion="2.0" |
| [ShareButton Control](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_sharebutton_adaptive_ui.htm&release=264.0.0&type=5 "The ShareButton is a header action control designed to trigger native mobile operating system sharing directly from attachment viewers and detail headers (for example, Picture Taking Tags, Image or Video Navigation Viewer).") | No | Yes | Requires schemaVersion="2.0" |
| [SortOptions Control](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_sortoptions_adaptive_ui.htm&release=264.0.0&type=5 "The SortOptions is an Adaptive UI-styled list-header control. It renders an interactive trigger that opens a flyout menu containing configurable sort criteria. It pairs with GroupedList and IndexBar on lookup, master-detail, and selection screens.") | No | Yes | Requires schemaVersion="2.0" |
| [TextDisplay Control](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_textdisplay_adaptive_ui.htm&release=264.0.0&type=5 "A TextDisplay is a read-only multiline text component designed to render uneditable text content inside structured containers such as CardContainer or dialog views like SingleSectionDialogPage.") | No | Yes | Requires schemaVersion="2.0" |
| [Welcome Control](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_welcome_adaptive_ui.htm&release=264.0.0&type=5 "The welcome control is a header component designed for the Adaptive UI pages. It brings user identity, date navigation, and KPI metrics together into a single, responsive layout. This control replaces older header designs to create a unified experience.") | No | Yes | Requires schemaVersion="2.0" |
| ActionBar | Yes | Yes | Compatible (Updated with Adaptive UI styling) |
| AdvancedSearchControl | Yes | Yes | Compatible (Updated with Adaptive UI styling) |
| Area | Yes | Yes | Compatible (Updated with Adaptive UI styling) |
| Banner | Yes | Yes | Compatible (Updated with Adaptive UI styling) |
| ButtonGridArea | Yes | Yes | Compatible (Updated layout pattern) |
| CalendarControl | Yes | Yes | Compatible (Updated with Adaptive UI styling) |
| Card | Yes | Yes | Compatible (Updated layout pattern) |
| CardContainer | Yes | Yes | Compatible (Updated with Adaptive UI styling) |
| CheckBox | Yes | Yes | Compatible (Updated with Adaptive UI styling) |
| CockpitList | Yes | Yes | Compatible (Updated with Adaptive UI styling) |
| CockpitSections | Yes | Yes | Compatible (Updated; includes CockpitSection) |
| ContextMenu | Yes | Yes | Compatible (Updated with Adaptive UI styling) |
| DashboardSection | Yes | Yes | Compatible (Updated layout pattern) |
| DatePickerField | Yes | Yes | Compatible (Updated with Adaptive UI styling) |
| Dropdown | Yes | Yes | Compatible (Updated with Adaptive UI styling) |
| EmbeddedList | Yes | Yes | Compatible (Updated with Adaptive UI styling) |
| FilteredViewAreaSection | Yes | Yes | Compatible (Updated; includes selector strip & ImageSelector) |
| GoogleMap | Yes | Yes | Compatible (Updated with Adaptive UI styling) |
| GroupedButtonList | Yes | Yes | Compatible (Updated with Adaptive UI styling) |
| GroupedElementsArea | Yes | Yes | Compatible (Updated layout pattern) |
| GroupedList | Yes | Yes | Compatible (Retains legacy metrics in Compatibility mode) |
| GroupElement | Yes | Yes | Compatible (Updated with Adaptive UI styling) |
| ImageButton | Yes | Yes | Compatible (Updated with Adaptive UI styling) |
| InputArea | Yes | Yes | Compatible (Updated with Adaptive UI styling) |
| InputAreaMultiLine | Yes | Yes | Compatible (Updated with Adaptive UI styling) |
| LinkBar | Yes | Yes | Compatible (Updated with Adaptive UI styling) |
| Lookup | Yes | Yes | Compatible (Updated with Adaptive UI styling) |
| MediaListControl | Yes | Yes | Compatible (Updated; includes MediaControl) |
| MenuItem | Yes | Yes | Compatible (Updated; includes MenuItems) |
| Merger | Yes | Yes | Compatible (Updated with Adaptive UI styling) |
| MultiSelectionGroupedList | Yes | Yes | Compatible (Retains legacy metrics in Compatibility mode) |
| MultiSectionPage | Yes | Yes | Compatible (Updated layout pattern) |
| NavigationMenuContainer | Yes | Yes | Compatible (Updated; includes NavigationMenuItem) |
| NoDataMessage | Yes | Yes | Compatible (Updated with Adaptive UI styling) |
| Page | Yes | Yes | Compatible (Updated with Adaptive UI styling) |
| PageHeader | Yes | Yes | Compatible (Updated; includes HeaderLine) |
| QuickActionCardContainer | Yes | Yes | Compatible (Updated with Adaptive UI styling) |
| Section | Yes | Yes | Compatible (Updated layout pattern) |
| SelectionBox | Yes | Yes | Compatible (Updated with Adaptive UI styling) |
| SignatureControl | Yes | Yes | Compatible (Updated with Adaptive UI styling) |
| SingleElementArea | Yes | Yes | Compatible (Updated layout pattern) |
| SplitScreenPage | Yes | Yes | Compatible (Updated layout pattern) |
| Stepper | Yes | Yes | Compatible (Updated with Adaptive UI styling) |
| TabbedViewAreaSection | Yes | Yes | Compatible (Updated; includes Tab and TabSelector) |
| TimePickerField | Yes | Yes | Compatible (Updated with Adaptive UI styling) |
| Welcome | Yes | No | Not Compatible (Deprecated; use UserWelcomeV2) |
| UserWelcome | Yes | No | Not Compatible (Deprecated; use UserWelcomeV2) |
| AttachmentFolder | Yes | Yes | Compatible (Unchanged; maintains original styling) |
| BreadCrumbControl | Yes | Yes | Compatible (Unchanged; includes multi-selection & hierarchy) |
| CockpitImage | Yes | Yes | Compatible (Unchanged; maintains original styling) |
| CockpitMap | Yes | Yes | Compatible (Unchanged; maintains original styling) |
| DataImportWizard | Yes | Yes | Compatible (Unchanged; maintains original styling) |
| EnhancedDecisionList | Yes | Yes | Compatible (Unchanged; maintains original styling) |
| FastDataEntryGrid | Yes | Yes | Compatible (Unchanged; maintains original styling) |
| LoginArea | Yes | Yes | Compatible (Unchanged; maintains original styling) |
| PasswordArea | Yes | Yes | Compatible (Unchanged; maintains original styling) |
| SyncCardContainer | Yes | Yes | Compatible (Unchanged; maintains original styling) |
| ThemeSelection | Yes | Yes | Compatible (Unchanged; maintains original styling) |
| UIPluginV2 | Yes | Yes | Compatible (Unchanged; maintains original styling) |
| VisitDetails | Yes | Yes | Compatible (Unchanged; maintains original styling) |