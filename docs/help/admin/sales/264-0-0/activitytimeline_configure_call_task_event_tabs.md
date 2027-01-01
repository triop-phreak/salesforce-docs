---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7f5c89d44d9e18d0c8086a4adb3364830106639b101383ff5256105cb8ad01ba
title: Customize Buttons on the Tabbed Activity Composer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/activitytimeline_configure_call_task_event_tabs.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.activitytimeline_configure_call_task_event_tabs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 321adedd399682c8a4396391c6e7803f6c9e44b2cae2dff18d299a534f8a8485
description: If your page layouts have been customized and you don’t see the Log a Call, New Event, New Task, or Send an Email buttons on the tabbed activity composer, you can add them. Just add the appropriate buttons to the Salesforce Mobile and Lightning Experience Actions section of page layouts.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Customize Buttons on the Tabbed Activity Composer

If your page layouts have been customized and you don’t see the Log a Call, New Event, New Task, or Send an Email buttons on the tabbed activity composer, you can add them. Just add the appropriate buttons to the Salesforce Mobile and Lightning Experience Actions section of page layouts.

### Required Editions

Make sure the actions you want to add are included in the Global Publisher layout.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d163365e32">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d163365e32 ">To add buttons to page layouts:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d163365e32 ">Customize Application and Modify All Data</td>
          </tr>
        </tbody>
      </table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in: <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

1. View the page layout for the object you want to update.
2. Make sure buttons for **New Task**, **New Event**, **Log a Call**, and **Send an Email** (not Send Email) are added to the Salesforce Mobile and Lightning Experience Actions section of the page layout.

Make sure your users have permission to create new tasks and events, log calls, and send email.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note The **Send an Email** mobile action is not supported on cases.

#### See Also

- [Actions in Lightning Experience](https://help.salesforce.com/articleView?id=actions_in_lex.htm&language=en_US)
- [How Actions Are Ordered in Lightning Experience](https://help.salesforce.com/articleView?id=actions_in_lex_ordering.htm&language=en_US)
- [Page Layout](https://help.salesforce.com/articleView?id=customize_layout.htm&language=en_US)
- [Permission Sets](https://help.salesforce.com/articleView?id=perm_sets_overview.htm&language=en_US)
- [Switch Between the Tabbed and Dynamic Activity Composer](https://help.salesforce.com/s/articleView?id=sales.activity_composer_return_to_tabbed.htm&type=5&language=en_US)