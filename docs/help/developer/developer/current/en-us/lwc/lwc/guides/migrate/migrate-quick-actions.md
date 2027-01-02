---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bf85ee9da171f6b73cd11731c1e23beb47f0d96feaa22da6c408feb0b5094afe
title: Migrate Quick Actions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/migrate/migrate-quick-actions.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/migrate-quick-actions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a22bc68b7d833cbbb05b6d6bd0d8625eaf963c0fe99d9d88089340d6c64739f9
products:
  - Salesforce Platform
---
# Migrate Quick Actions

Migrate an Aura quick action by updating the `*.js-meta.xml` file on your Lightning web component. There are two types of Aura quick actions:

- A modal with standard action controls, such as a Cancel button, which implements the `force:lightningQuickAction` interface
- A modal without additional controls, which implements the `force:lightningQuickActionWithoutHeader` interface

Here's the Aura syntax for the `force:lightningQuickAction` interface.

```xml
<aura:component implements="force:lightningQuickAction">
    <!-- your code here -->
</aura:component>
```

Here's the Aura syntax for the `force:lightningQuickActionWithoutHeader` interface.

```xml
<aura:component implements="force:lightningQuickActionWithoutHeader">
    <!-- your code here -->
</aura:component>
```

**note:** LWC quick actions are currently supported only on the record page.

To configure your `*.js-meta.xml` file, see these resources:

- [`force:lightningQuickAction`](https://developer.salesforce.com/docs/platform/lwc/guide/migrate-interfaces.md#forcelightningquickaction)
- [`force:lightningQuickActionWithoutHeader`](https://developer.salesforce.com/docs/platform/lwc/guide/migrate-interfaces.md#forcelightningquickactionwithoutheader)

## LWC Quick Actions

LWC quick actions can be a _screen action_ or a _headless action_. A screen quick action appears in a modal window. A headless quick action executes custom code without a modal window.
You can also use a headless quick action to [navigate to another page](https://developer.salesforce.com/docs/platform/lwc/use/use-navigate-quick-action.md) using the `lightning/navigation` module.
For more information, see [Configure a Component for Quick Actions](https://developer.salesforce.com/docs/platform/lwc/use/use-config-for-quick-actions.md).

A common use case for using an LWC quick action is to provide custom functionality that's not available with [standard quick actions](https://help.salesforce.com/s/articleView?id=platform.actions_overview.htm) or [default actions](https://help.salesforce.com/s/articleView?id=platform.default_actions_overview.htm).
For example, you want to display a modal with information, and then include a button that displays a create record modal. In an Aura quick action, you can call `force:recordCreate` when the button is clicked. When you migrate to an LWC quick action, you can use the `lightning/navigation` module to achieve the same behavior.

## Quick Action Navigation Differences

A custom quick action can open an Aura-based modal or an LWC-based modal.

Aura-based modals are opened by triggering an Aura quick action. LWC-based modals are opened by triggering an LWC quick action. However, an Aura quick action can also open an LWC-based modal via the `force:recordCreate` event if an [LWC-enabled object](https://developer.salesforce.com/docs/platform/lwc/reference/reference-objects-lwc.md) is passed to the event.

An Aura-based modal cannot be URL addressable, which means the browser doesn't track the modal in its history. An LWC-based modal is URL addressable, and you can use the browser's Back button to go back to the modal.

After you create the record successfully, you are either returned back to the original record page that triggered the quick action or redirected to the newly created record page. This behavior is known as _post-save navigation_ behavior.

## Post-Save Navigation

Post-save navigation is determined by several factors, whether the modal is Aura- or LWC-based and whether the modal is stacked. Modals that are opened by Aura quick actions are not stacked, which means that a modal is closed when another is opened.

For example, let's say you have an Aura component that implements `force:lightningQuickAction`. The component contains a button that calls `force:recordCreate` for the case object, which is an LWC-enabled object.

```javascript
createRecord: function(component, event, helper) {
    var createRecordEvent = $A.get("e.force:createRecord");
    createRecordEvent.setParams({
        "entityApiName": "Case"
    });
    createRecordEvent.fire();
}
```

When the event is fired, the Aura-based modal is closed automatically. It then displays the **Create Case** modal, which is an LWC-based modal that's not stacked. After you save the new case record, you are redirected to the newly created record page.

To achieve the same behavior with an LWC quick action, use the `lightning/navigation` module.

```javascript
createRecord() {
  this[NavigationMixin.Navigate]({
    type: 'standard__objectPage',
    attributes: {
      objectApiName: 'Case',
      actionName: 'new'
    }
  }, true);
}
```

For more information, see [Quick Action Navigation](https://developer.salesforce.com/docs/platform/lwc/use/use-navigate-quick-action.md).

## Differences in Post-Save Navigation

Salesforce enforces the [Enabled LWC Stacked Modals release update](https://help.salesforce.com/s/articleView?id=release-notes.rn_general_lwc_modals.htm&release=252) in Spring '25.
This table shows post-save navigation behavior with the release update enabled as compared to its previous behavior.

|                                     | Enable LWC Stacked Modal Release Update | LWC Stacked Modal Release Update Not Enabled | Example                                                                                                                                                   |
| ----------------------------------- | --------------------------------------- | -------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Default Action**                  | Returns back                            | Returns back                                 | On an account page, click the New Case action. A modal for new case creation is displayed.                                                                |
| **LWC Quick Action (stacked)**      | Returns back                            | Returns back                                 | Add an LWC quick action to a contact page. The quick action opens a modal, which contains a button that opens another modal using `lightning/navigation`. |
| **LWC Quick Action (not stacked)**  | Redirects to newly created record page  | Redirects to newly created record page       | Add an LWC quick action to a contact page. The quick action opens a modal.                                                                                |
| **Aura Quick Action (not stacked)** | Redirects to newly created record page  | Returns back                                 | Add an Aura (Lightning Component) quick action to a contact page. The quick action creates a case using a `lightning:recordEditForm` base component.      |

## Customize Post-Save Navigation Behavior

To customize post-save navigation in an LWC quick action, use the `lightning/navigation` module. Consider these differences between Aura and LWC quick actions.

- Aura quick actions—Modals opened by Aura quick actions redirect you to the newly created record page after record save. If you used `force:createRecord`, consider using LWC quick actions instead so you can configure post-save navigation to return you back to the original record page that triggered the quick action.
- LWC quick actions—When using the `lightning/navigation` module, the newer modal overlays and stacks on the previous modal by default. To automatically close the previous modal when navigating, set replace to `true`. When replace is `true`, post-save navigation redirects you to the newly created record.

**See Also**

- [Navigate to Different Page Types](https://developer.salesforce.com/docs/platform/lwc/use/use-navigate-page-types.md)
