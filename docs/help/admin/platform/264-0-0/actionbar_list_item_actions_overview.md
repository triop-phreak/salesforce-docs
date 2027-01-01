---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 361eda600cedd8149e8679d4964d9182c5c779546b62d076ee2fe37cb1cfecb2
title: List Item Actions in the Salesforce Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/actionbar_list_item_actions_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.actionbar_list_item_actions_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 03ec3a96eb3dd212423f72e7c8c4d424381c5a4bd8c94ea4b5a94516ab4a1bb7
description: List item actions give you access to your actions in list views, task lists, and related record lists. You can use list item actions to update records directly from lists.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# List Item Actions in the Salesforce Mobile App

List item actions give you access to your actions in list views, task lists, and related record lists. You can use list item actions to update records directly from lists.

To access list item actions, navigate to a list view or task list or open a related list from an object’s related information page. Then swipe left on the desired record.

Hide list item actions by swiping the list item back to the right or by tapping another item in the list.

## List Views

List item actions in list views don’t have the same actions that are available in the action bar when viewing an object’s record. For example, when a user visits an opportunity record in the Salesforce mobile app, the actions in its action bar reflect the actions in the Salesforce Mobile and Lightning Experience Actions section of the Opportunity page layout.

However, when the user swipes left on an opportunity from a list view, as you can see below, the actions that display come from the list of predefined actions for opportunities. See [How Predefined Actions Are Ordered in the Salesforce Mobile App Action Bar and List Item Actions](https://help.salesforce.com/s/articleView?id=platform.actionbar_how_actions_are_ordered.htm&release=264.0.0&type=5 "Your org’s page layouts and publisher layouts control the order in which actions appear in the Salesforce mobile app action bar and list item actions. If you don’t customize the actions in the action bar on a page layout or global publisher layout, Salesforce predefines the location of key actions.") for the breakdown of predefined actions for each object.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:bottom;">
              <p style="margin-bottom:0;">Here’s the All Opportunities list view.</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:bottom;">
              <p style="margin-bottom:0;">Swipe a list item to the left to reveal list item actions.</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:bottom;">
              <p style="margin-bottom:0;">Tap <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/s1_actionbar_ellipsis_icon.png" alt="Action menu icon"></span> to show the action menu, with the full list of actions
                available for the list item.</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><span style="vertical-align:text-bottom;display:inline-block;"><img style="width:250px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/mobile_app_list_item_actions_1.png" alt="All Opportunities List View"></span></td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><span style="vertical-align:text-bottom;display:inline-block;"><img style="width:250px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/mobile_app_list_item_actions_2.png" alt="Opportunities List View Swipe"></span></td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><span style="vertical-align:text-bottom;display:inline-block;"><img style="width:250px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/mobile_app_list_item_actions_3.png" alt="Opportunities List View Action Menu"></span></td>

          </tr>
        </tbody>
      </table>

## Related Lists

List item actions on related lists in the app reflect the same actions as the related list in Lightning Experience. Usually, these are the standard actions Edit and Delete, but can vary by object. For example, in Lightning Experience, the actions available in the dropdown menu on an Opportunity related list item are the same set of actions that Salesforce mobile app users see when swiping left on the same record in the related list.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note Even if your org doesn’t have Lightning Experience enabled, the actions on related lists that you see in the Salesforce mobile app still match the actions that would appear on the related list items in Lightning Experience if it was enabled.

![List Item Actions on Related Lists](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/mobile_app_related_list_actions_opp.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note Task and event list items are different than other objects when they display in related lists. In the mobile app, when you tap the Tasks item from the menu, you can swipe left on an item in the My Tasks list view and see the predefined actions for tasks. However, tasks and events in the Open Activities or Activity History related lists in the mobile app have no actions and aren’t swipe-able.