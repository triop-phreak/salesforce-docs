---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bd2bb85cbd7776915cec161dc6ba0d3f7c3d19ff5f06b6d7ae210693e025daf8
title: Accessibility Mode Features
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/accessibility_mode_enabled.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.accessibility_mode_enabled.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d91d729aa0af6a26446e1f46cf84b5e0a5458924ace7e3d94f27750bba3d2c75
description: Learn how accessibility mode changes your experience using Salesforce.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Accessibility Mode Features

Learn how accessibility mode changes your experience using Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions except <strong>Database.com</strong></td></tr></tbody></table>

## Accessibility Mode Features That Enhance Usability

- Access setup pages from a Setup link at the top of the page.
- Dropdown menus include a Go button that you select to navigate to the option you choose in the dropdown list.
- Menu buttons are rendered as a dropdown list with a Go button.
- Overlay pages are rendered as separate popup windows.
- The HTML editor is replaced with a text box. This text box only accepts HTML and does not recognize plain text entries like carriage returns. To separate content, you must use paragraph or line break HTML tags.
- When viewing a dashboard, the View Dashboard auto-complete filter is replaced with a standard dropdown menu.
- The Edit Columns link on the Manage Members page, accessible via the Manage Members dropdown on a campaign detail page, becomes a dropdown button. The Edit Columns overlay is replaced by a standard setup page.
- Clicking a requested meeting in the Open Activities related list and in some list views doesn’t open the meeting detail page. Instead, a dialog opens that instructs you to contact the meeting organizer for details about the requested meeting.
- The Turn My Email On dropdown list on a Chatter group displays as a Chatter Email Settings link that opens your settings for receiving Chatter email.

## Disabled Chatter Features

- Edit Chatter posts and comments

## Disabled Calendar Features

- Event detail overlays in the calendar view
- Drag-and-drop editing
- Drag-and-drop scheduling
- Click-and-create events
- The New Meeting Request button on the Open Activities related list
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_note.png)
    
    Note As a result, you can’t request a meeting in accessibility mode, and the Requested Meetings subtab in the Calendar section of the Home tab doesn’t display any meetings.

## Disabled Report and Dashboard Features

- Drag-and-drop editing in the dashboard builder
- Creating and editing reports in report builder
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_note.png)
    
    Note Report builder is required to create or edit joined reports and reports containing cross filters or buckets. Users with accessibility mode enabled can run those reports, but can’t create or edit them. To create reports in accessibility mode, you must use the report wizard.
- Drag-and-drop to move reports and dashboards between folders

## Disabled List View Features

- Related list hover links
- These enhanced list features:
    - Inline editing
    - Rearranging and adjusting the width of columns
    - Editing, deleting, or refreshing the current list view
    - Changing the number of records displayed per page
    - Jumping to a specific page of results

## Other Disabled Features

- The Check Spelling button for solutions
- The latest Manage Members page
- The Recent Tags dropdown menu when you add the tag component to the sidebar
- When finding similar opportunities, the Match Criteria sidebar on the search results page
- The list of similar questions as you type a question in an answers zone

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_tip.png)

Tip Users with accessibility mode enabled should use the search box on the Answers tab to see if their question has already been asked before they post their question.