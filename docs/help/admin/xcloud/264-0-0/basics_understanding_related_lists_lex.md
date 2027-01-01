---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3ec735e2a62bde1e8fdcdfa0d2bc324c9cc61f721a2b58420ba9968622e45ef5
title: Work with Related Lists on Records in Lightning Experience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/basics_understanding_related_lists_lex.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.basics_understanding_related_lists_lex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: db8aef16ee2d6b0350298ac508e9a7aeeca73bd87bd16b090fb2092ca8f5f609
description: Records in Salesforce include details and links to other related records. With some related lists, you can perform common tasks for the related object, like create records, or attach files.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Work with Related Lists on Records in Lightning Experience

Records in Salesforce include details and links to other related records. With some related lists, you can perform common tasks for the related object, like create records, or attach files.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions</td></tr></tbody></table>

When related information is in the main region on a record, cards display on the Related tab (1). When related lists are in the narrow sidebar region on a record, cards are grouped on the sidebar (2). Where related list cards appear on the page is highly configurable by object and can be different for your org.

![Possible locations of related list cards on records in Lightning Experience](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/find_related_list_positions.png)

- Related list buttons (1) are in the upper-right corner of each related list card. If there are multiple buttons, use the pull-down menu to access them. In some related lists, you can select multiple records and perform mass actions.
- Each item in a related list card includes a link (2) that opens the related record.
- Record-specific actions (3) are in the pull-down menu next to each related record.
- When related list cards are in a wide region on the page, each card displays up to six records. In a narrow region, related list cards display up to three records. To see the full list of related records, select **View All** (4).

![Possible locations of related list cards on records in Lightning Experience](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/basics_related_lists_lex.png)

To open the full related list, click **View All**. From there, you can take more actions on the related list. For example, to sort the related list by multiple columns, click ![Sort by multiple columns icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/multisort_120.png).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_note.png)

Note You can sort by multiple columns only on related lists for objects that render with Lightning Web Components (LWC). If you don’t see ![Sort by multiple columns icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/multisort_120.png), then sort by multiple columns isn’t supported for that related list.

To add quick filters to the related list, click ![Filter icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/filterList_120.png). Related list quick filters act similarly to list view filters except they aren’t saved, persist only throughout your current session, and can’t be shared. In some related lists, you can also see the filters applied by your Salesforce administrator in the filter panel. Only your administrator can remove or change these filters.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_note.png)

Note Quick filters aren’t supported in all related lists. Unsupported lists include, but aren’t limited to, the Activity History, Open Activities, Assets, File, Other Related People, and Attachments related lists. Quick filters also aren’t available for formula fields. For Enterprise Territory Management users, quick filters are available only for Accounts and only in the Assigned Territories and Users in Assigned Territories related lists.

![Expanded related list screenshot](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/basics_related_lists_lex_viewall.png)

The related lists you can view and use, and how the lists appear, depend on:

- Your user permissions
- User interface and page layout customizations made by your Salesforce administrator
- Personal customizations you can make

A manual page refresh is sometimes required in order for your related lists to show the latest changes. A manual page refresh is needed if:

- You create, update, or delete a related record with an Apex controller.
- You create, update, or delete a related record with a flow.
- Another user creates, updates, or deletes a related record.
- Emails are sent but not showing up in the related list.