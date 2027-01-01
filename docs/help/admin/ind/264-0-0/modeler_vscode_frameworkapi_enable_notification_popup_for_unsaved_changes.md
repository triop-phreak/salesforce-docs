---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b98b9d1c210d4c5d8aee6d77840be9575faadb3f0fc9437757474bb606c174db
title: Enable Pop-Up Notification about Unsaved Data Changes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_frameworkapi_enable_notification_popup_for_unsaved_changes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_frameworkapi_enable_notification_popup_for_unsaved_changes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 06d4e85c6f87176a9243b3e9f8e645767f34bc8c68d78ae12649487db46281b9
description: You can show a pop-up notification on a mobile on iOS platform to inform users about unsaved data in the Consumer Goods Cloud offline mobile app.
products:
  - Consumer Goods
release: "264"
---
# Enable Pop-Up Notification about Unsaved Data Changes

You can show a pop-up notification on a mobile on iOS platform to inform users about unsaved data in the Consumer Goods Cloud offline mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

The pop-up appears after you update the pages under the Store Check card and return to the Store Cockpit or main page, or switch to another app.

Append this code in a pre or post `UserExit` of `BoUser.beforeLoadAsync`:

```
if(Utils.isDefined(PublicSettings) && Utils.isDefined(PublicSettings.setNotificationPopupForUnsavedChangesEnabled)) {
   PublicSettings.setNotificationPopupForUnsavedChangesEnabled(true);
}
```