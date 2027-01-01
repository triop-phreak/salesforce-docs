---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7c580f8984637002893eb4752d9c58817243e019dc2701c5d9bd366c7f151728
title: Accessibility Tips for Salesforce Classic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/accessibility_recommendations.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.accessibility_recommendations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 266b562d0d0cce39f7e808961103e18ac5c1c5fd523a2cac5e514e10212e5e17
description: Learn about accessibility features for sighted keyboard users and specific color users.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Accessibility Tips for Salesforce Classic

Learn about accessibility features for sighted keyboard users and specific color users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions except <strong>Database.com</strong></td></tr></tbody></table>

## Sighted Keyboard Users

- Selected areas on the screen include highlights to give you an on-screen visual indication of focus.
- These elements are identified in our page markup to help you interact with them.
    - Headings are marked as headings rather than field set and legend elements to group form controls.
    - The main heading for the page (typically at the start of the main content area) is a level 1 heading. You can shift to this heading with a shortcut key.
    - Data tables have data table markup (except for enhanced list views in Standard Mode) to aid identification of headers for each cell.
    - Lists provided in the main content area are marked as lists.
- A skip link (the first keyboard-focusable link on each page) allows you to shift the focus to the start of the main content area. This feature bypasses the navigational menus before the main content area and reduces the number of tab presses required to reach the main content area of the page.
- Keyboard focus is placed inside dialog boxes when they open and remains locked there until the dialog is closed.
- On edit pages, the keyboard focus defaults to the first editable field on the page. When creating or editing a task or event, the keyboard focus defaults to the Subject field, regardless of its location on the page.
- Buttons, links, and fields that aren't currently active are labeled with a “disabled” attribute. For example, when using a wizard with multiple steps, some buttons are disabled until you select a specific option.

## Specific Color Users

Browser and operating system settings don’t change the colors displayed within images. Salesforce implements many images as background images, which aren’t displayed when browser and operating system settings for color display are in effect. If you rely on browser settings and your operating system to change your display to a particular color combination, try to:

- Display image text alternatives to access information provided by important images.
- Override our CSS for these classes: assistiveText, zen-assistiveText. Then set your browser settings according to your preferences.

In addition,

- Some charts (for example, in reports and dashboards) rely on color to display information. If you have trouble interpreting the information in charts, select **Color-Blind Palette on Charts** from your personal detail page. This option sets an alternate color palette for charts that has been optimized for use by color-blind users. Dashboard emails don’t use the alternate palette. You can also click a chart to view its source report.
- Dashboards contain charts and graphs that are visual in nature. To access the report data used to generate the chart or graph, select the dashboard component.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_note.png)
    
    Note The underlying report can contain more data than what is represented in the dashboard component. It can also contain some data that you don’t have access to due to sharing settings.