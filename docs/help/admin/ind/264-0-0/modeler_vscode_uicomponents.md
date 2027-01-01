---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b710492e163bcb8ba277f0965cb6dc799b7152071fcb393316f5ed920ab15679
title: UI Component Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_uicomponents.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_uicomponents.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 172e78e98a3830c99d94aaa5e982d22129777d6cc4cf1d153d840655a0860c67
description: Learn about the UI component settings in the Consumer Goods Cloud Offline mobile app that are configurable by using themes. The UI component settings use the standard color and button macros to define the values for component properties such as background, font, and border colors.
products:
  - Consumer Goods
release: "264"
---
# UI Component Settings

Learn about the UI component settings in the Consumer Goods Cloud Offline mobile app that are configurable by using themes. The UI component settings use the standard color and button macros to define the values for component properties such as background, font, and border colors.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

Example 1: The Call Calendar component uses `#Color1#` for the standard font color. By using a theme, however, you can go to the Mobile Themes under Sync Management app, and in the Components subtab, change the font color.`calendar.fontcolor` has the value

![UI component settings for various UI components in the default Salesforce theme](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/modeler_vscode_uicomponents.png)

View the settings for a UI component in the Components subtab under the Mobile App Themes tab in the Sync Management app.

Settings that you can customize for a UI component include:

- fontColor: The font color of the UI component.
- borderColor: The border color of the UI component.
- backgroundColor: The background color of the UI component.
- selectedItemBackgroundColor: The background color of the selected element in the UI component.
- selectedItemFontColor: The font color of the selected element in the UI component.
- pressedBackgroundColor: The background color of the element that the user clicks in the UI component.

Use a theme to overwrite standard button macros for a specific UI component. When a button macro isn't defined in the UI component, then the standard button macro is used.

Transfer a UI component to a different theme by exporting the component and its settings as a CSV file and then importing the CSV into another theme in the same org or in a different org.

Keep this considerations in mind when you configure a UI component.

- Each component setting can only refer to other settings in its definition by using the setting name. Components can’t refer to settings in other components.
- The setting can hold an RGB value or a reference to a macro name. When you replace a macro, the modeler searches for the macro in the UI component. If it doesn’t find the macro, then the modeler searches for a matching key in the color or button macros.
- UI component setting names begin with a lowercase letter.

- **[About Component](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_about.htm&release=264.0.0&type=5)**  
    The About UI component shows the version information for the Consumer Goods Cloud Offline mobile app.
- **[ActionBar Component](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_actionbar.htm&release=264.0.0&type=5)**  
    Show action buttons on a card container by using the ActionBar UI component.
- **[AdvancedSearch Component](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_advancedsearch.htm&release=264.0.0&type=5)**  
    Use the AdvancedSearch UI component to search and to set favorite search conditions.
- **[Area Component](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_areacomponent.htm&release=264.0.0&type=5)**  
    The Area UI component is a container for UI components. It defines the look and feel of the menu items and other UI elements in the area.
- **[AttachmentFolder Component](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_attachmentfolder.htm&release=264.0.0&type=5)**  
    The AttachmentFolder UI component stores attachments such as documents, images, and videos.
- **[AttachmentViewer Component](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_attachmentviewer.htm&release=264.0.0&type=5)**  
    Use the AttachmentViewer UI component to open attachments by using an internal or external viewer.
- **[BannerFilter Component](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_bannerfilter.htm&release=264.0.0&type=5)**  
    Use the BannerFilter UI component to filter the list of options in the order banner.
- **[Call Calendar Component](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_callcalendar.htm&release=264.0.0&type=5)**  
    The Call Calendar UI component defines a calendar, such as the calendar in the Agenda module of the core application.
- **[Card Container Component](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_cardcontainer.htm&release=264.0.0&type=5)**  
    The Card Container UI component defines a Basic, Chart, Highlight, List, or Summary card.
- **[Checkbox Component](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_checkboxcontainer.htm&release=264.0.0&type=5)**  
    The Checkbox UI component defines a checkbox that can be selected or cleared.
- **[Context Menu Component](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_contextmenu.htm&release=264.0.0&type=5)**  
    The Context Menu UI component defines a menu with a set of options in the page header or in a list.
- **[Dashboard Component](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_dashboard.htm&release=264.0.0&type=5)**  
    Configure a landing page by using the Dashboard UI component in the Consumer Goods Offline Mobile app.
- **[Date and Time Picker Component](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_datetimepicker.htm&release=264.0.0&type=5)**  
    The Date and Time Picker UI component enables users to select a date and time.
- **[Dropdown Component](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_dropdown.htm&release=264.0.0&type=5)**  
    Use the Dropdown UI component to show and filter menu items in the HeaderLine component.
- **[EnhancedDecisionList Component](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_enhancedecisionlist.htm&release=264.0.0&type=5)**  
    The EnhancedDescisionList UI component shows a decision list.
- **[FastDataEntryGrid Component](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_fastdataentry.htm&release=264.0.0&type=5)**  
    Use the FastDataEntryGrid UI component to easily enter large volumes of data.
- **[GroupedButtonList Component](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_groupedbuttonlist.htm&release=264.0.0&type=5)**  
    The GroupedButtonList UI component shows list items as tiles rather than as rows.
- **[GroupElement Component](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_groupelement.htm&release=264.0.0&type=5)**  
    The GroupElement UI component defines a container that can show any UI element.
- **[HeaderLine Component](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_headerline.htm&release=264.0.0&type=5)**  
    Accommodate the condition and hurdles button on the Order screen by using the HeaderLine UI component.
- **[InputArea Component](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_inputarea.htm&release=264.0.0&type=5)**  
    Use the InputArea UI component to define the color scheme for font, background, and borders of editable and read-only input areas.
- **[LinkBar Component](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_linkbar.htm&release=264.0.0&type=5)**  
    Use the LinkBar UI component to add custom links in the Consumer Goods Offline mobile app.
- **[List Component](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_list.htm&release=264.0.0&type=5)**  
    The List UI component defines the BreadCrumbControl, CockpitList, EmbeddedList, GroupedList, MultiSelectionBreadCrumbControl, and MultiSelectionGroupedList UI components.
- **[Lookup Component](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_lookup.htm&release=264.0.0&type=5)**  
    Use the Lookup UI component to perform a lookup search.
- **[MediaList Component](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_medialist.htm&release=264.0.0&type=5)**  
    Use the MediaList UI component to add attachments.
- **[MessageBox Component](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_messagebox.htm&release=264.0.0&type=5)**  
    With the MessageBox UI component, show the user informational messages.
- **[NavigationBar Component](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_navigationbar.htm&release=264.0.0&type=5)**  
    The NavigationBar UI component defines the navigation bar and cockpit navigation components.
- **[Page Component](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_page.htm&release=264.0.0&type=5)**  
    The Page UI component contains all of the UI components on a page in the Consumer Goods Cloud Offline mobile application.
- **[PageHeader Component](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_pageheader.htm&release=264.0.0&type=5)**  
    The PageHeader UI element displays a header with a title, buttons, and menus.
- **[SelectionBox Component](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_selectionbox.htm&release=264.0.0&type=5)**  
    The SelectionBox UI component defines a group of elements that the user can select, similar to a group of radio buttons or checkboxes.
- **[SignatureControl Component](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_mobile_theme_signature_control.htm&release=264.0.0&type=5)**  
    The SignatureControl UI element captures one or more signatures for a business transaction in the offline mobile app and stores it as an attachment.
- **[SyncCard Component](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_synccard.htm&release=264.0.0&type=5)**  
    The SyncCard UI component shows the latest sync information.
- **[Tabs Component](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_tabs.htm&release=264.0.0&type=5)**  
    The Tabs UI defines FilteredViewAreaSection, TabbedViewAreaSection, and TabSelector UI Components.
- **[Theme Selection Component](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_ui_themeselection.htm&release=264.0.0&type=5)**  
    Use the Theme Selection UI component to apply a theme in the Consumer Goods Cloud Offline mobile app. Place the Theme Selection component in the application based on business logic. The list of themes depends on the mobile themes configured in Salesforce.
- **[TriState Component](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_tristate.htm&release=264.0.0&type=5)**  
    Use the TriState UI in advanced search to indicate the field status.
- **[UIPlugin Component](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_uiplugin.htm&release=264.0.0&type=5)**  
    Use the UIPlugin component to include charts and graphs in a card and to refer all color macros in the UI components.

#### See Also

- [Add Components to Mobile App Themes](https://help.salesforce.com/s/articleView?id=ind.se_task_add_comp_theme.htm&type=5&language=en_US)
- [Edit Mobile App Theme Component Settings](https://help.salesforce.com/s/articleView?language=en_US&id=sf.se_task_edit_mob_app_theme_comp_setting.htm)