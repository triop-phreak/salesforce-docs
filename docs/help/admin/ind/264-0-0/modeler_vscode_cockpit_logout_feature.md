---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 09f8e1b880464673a0c895f481feb713e967d5b6cb17f02a9f3637ac019a9eb2
title: Logout in Cockpit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_cockpit_logout_feature.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_cockpit_logout_feature.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 49984d30410c2ad84033af2b7c4915369e2b3fbb9eda91eb387b51c1c4db08c3
description: Use the logout() and changePasswordAsync() methods to trigger the logout and change password functionality in the Consumer Goods Cloud offline mobile app.
products:
  - Consumer Goods
release: "264"
---
# Logout in Cockpit

Use the `logout()` and `changePasswordAsync()` methods to trigger the logout and change password functionality in the Consumer Goods Cloud offline mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in Performance, Unlimited, and Enterprise Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

This method triggers the logout process.

`<Action actionType="LOGIC" name="LogoutUser" call="ApplicationContext::User.logout"/>`

This method initiates the change password process.

```
<Action actionType="LOGIC" name="LogoutUser" call="ApplicationContext::User.changePasswordAsync">
  <TransitionTo action="AfterPWDChanged" />
```