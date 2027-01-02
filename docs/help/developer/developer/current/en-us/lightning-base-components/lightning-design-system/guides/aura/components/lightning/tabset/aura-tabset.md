---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f30458274900c5ba5fc4dfeb451131a4ba3339af119b1b007a14bab4f8a2bfe7
title: Tabset
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/tabset/aura-tabset.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-tabset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9eb08e0bbf7f835b8256dd67e0b48c2a766eeae912690534cde2c592b9bc9684
products:
  - Salesforce Platform
---

# Tabset

**`lightning:tabset`**

Represents a list of tabs.

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App, Mobile Offline


**Example**





**Develop**


A `lightning:tabset` displays a tabbed container with multiple content areas, only one of which is visible at a time. Tabs are displayed horizontally inline with content shown below it. A tabset can hold multiple [`lightning:tab`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-tab.html) components as part of its body. The first tab is activated by default, but you can change the default tab by setting the `selectedTabId` attribute on the target tab.

Use the `variant` attribute to change the appearance of a tabset. The `variant` attribute can be set to default, scoped, or vertical. See Design Guidelines for more information.

This component implements styling from [tabs](https://v1.lightningdesignsystem.com/components/tabs/) in the Lightning Design System.

Here is an example.

```html
<aura:component>
  <lightning:tabset>
    <lightning:tab label="Item One"> Sample Content One </lightning:tab>
    <lightning:tab label="Item Two"> Sample Content Two </lightning:tab>
  </lightning:tabset>
</aura:component>
```

## Add Content To Tab Programmatically

To add content programmatically to the tab body, use the `onactive` event handler. Here's an example with two tabs, which loads content when the tabs are selected.

```html
<lightning:tabset variant="scoped">
  <lightning:tab
    onactive="{! c.handleActive }"
    label="Accounts"
    id="accounts"
  />
  <lightning:tab onactive="{! c.handleActive }" label="Cases" id="cases" />
</lightning:tabset>
```

In your client-side controller, pass in the component and event to the helper.

```javascript
({
  handleActive: function (cmp, event, helper) {
    helper.loadTabs(cmp, event);
  },
});
```

Your client-side helper identifies the tab that's selected and adds your content using `$A.createComponent()`.

```javascript
({
  loadTabs: function (cmp, event) {
    var tab = event.getSource();
    switch (tab.get("v.id")) {
      case "accounts":
        this.injectComponent("c:myAccountComponent", tab);
        break;
      case "cases":
        this.injectComponent("c:myCaseComponent", tab);
        break;
    }
  },
  injectComponent: function (name, target) {
    $A.createComponent(name, {}, function (contentComponent, status, error) {
      if (status === "SUCCESS") {
        target.set("v.body", contentComponent);
      } else {
        throw new Error(error);
      }
    });
  },
});
```

## Dynamically Creating Tabs

To create tabs dynamically, use `$A.createComponent()`. This example creates a new tab when a button is clicked, and uses the `moretabs` facet to hold your new tab.

```html
<aura:component>
  <aura:attribute name="moretabs" type="Aura.Component[]" />
  <lightning:tabset variant="scoped">
    <lightning:tab label="Item One"> Some content here </lightning:tab>
    {!v.moretabs}
  </lightning:tabset>
  <!-- Click button to create a new tab -->
  <lightning:button label="Add tab" onclick="{!c.addTab}" />
</aura:component>
```

The client-side controller adds the `onactive` event handler and creates the tab content when the new tab is clicked.

```javascript
({
  addTab: function (component, event) {
    $A.createComponent(
      "lightning:tab",
      {
        label: "New Tab",
        id: "new",
        onactive: component.getReference("c.addContent"),
      },
      function (newTab, status, error) {
        if (status === "SUCCESS") {
          var body = component.get("v.moretabs");
          component.set("v.moretabs", newTab);
        } else {
          throw new Error(error);
        }
      }
    );
  },
  addContent: function (component, event) {
    var tab = event.getSource();
    switch (tab.get("v.id")) {
      case "new":
        // Display a badge in the tab content.
        // You can replace lightning:badge with a custom component.
        $A.createComponent(
          "lightning:badge",
          {
            label: "NEW",
          },
          function (newContent, status, error) {
            if (status === "SUCCESS") {
              tab.set("v.body", newContent);
            } else {
              throw new Error(error);
            }
          }
        );
        break;
    }
  },
});
```

Alternatively, you can conditionally display a tab using `aura:if`. This example creates the tab on initialization but hides it until the desired condition is met. You can display the hidden tab using `cmp.set('v.displayTab', !cmp.get('v.displayTab'));`.

```html
<aura:component>
  <aura:attribute name="displayTab" type="Boolean" default="false" />
  <lightning:tabset>
    <aura:if isTrue="{! v.displayTab }">
      <lightning:tab label="My Hidden Tab"> Your content here </lightning:tab>
    </aura:if>
    <!-- Your other lightning:tab components here -->
  </lightning:tabset>
</aura:component>
```

## Selecting a Tab Programmatically

To select a tab programmatically, add a change handler for the `id` attribute on `lightning:tab`. In this example, `tabId` is monitored by the change handler, which then fires the `handleChange` controller action to update the `selectedTabId` attribute.

```html
<aura:component>
  <aura:attribute name="tabId" type="String" default="2" />
  <aura:handler name="change" value="{!v.tabId}" action="{!c.handleChange}" />
  <lightning:tabset aura:id="tabs" selectedTabId="{!v.tabId}">
    <lightning:tab label="Item One" id="1"> Your content here </lightning:tab>
    <lightning:tab label="Item Two" id="2"> Your content here </lightning:tab>
    <lightning:tab label="Item Three" id="3"> Your content here </lightning:tab>
  </lightning:tabset>
  <lightning:button label="Toggle Tab" onclick="{!c.handleClick}" />
</aura:component>
```

After updating the tab ID to the new value, display the corresponding tab by updating the value on `selectedTabId`.

```javascript
({
  handleClick: function (cmp) {
    cmp.set("v.tabId", "3");
  },
  handleChange: function (cmp) {
    //Display content on the Item Three tab
    var selected = cmp.get("v.tabId");
    cmp.find("tabs").set("v.selectedTabId", selected);
  },
});
```

## Design Guidelines

Use `lightning:tabset` to enable users to easily switch between tabs to perform tasks without leaving the page. Assign a default tab based on the most important use case for the page.

We don't recommend using tabs to define a linear, ordered process since each tab functions independently of the others.

Tab labels must be consistent. For example, use a verb to let users identify a tab's purpose quickly.

Use tabset variants to group your content.

- The `default` variant creates global tabs. When you select a tab, its content replaces the content of the previously selected tab. The default variant tab encapsulates the content underneath it without enclosing it visually.
- The `scoped` variant creates a tab set that has a closed container with a defined border. Scoped tabs are useful for stacking several tabbed sections, where you want to change only a portion of the content displayed. When you click those tabs, the content at the bottom remains the same while the content at the top changes for the activity.
- The `vertical` variant is similar in appearance to the scoped variant, but the tabs are arranged vertically to the side instead of on the top.

You can nest scoped tabs within a global tab set, but don't nest global tabs. If additional hierarchy is necessary, consider using a `lightning:tree` component.

## Usage Considerations

When you load more tabs than can fit the width of the view port, the tabset provides navigation buttons for the overflow tabs.

You can nest `lightning:tab` within `aura:if` or `aura:iteration`. Otherwise, you must nest `lightning:tab` directly within `lightning:tabset` tags.

This component creates its body during runtime. You won’t be able to reference the component during initialization. You can set your content using value binding with component attributes instead.

For example, you can't create a `lightning:select` component in a tabset by loading the list of options dynamically during initialization using the `init` handler. However, you can create the list of options by binding the component attribute to the values. By default, the option's `value` attribute is given the same value as the option passed to it unless you explicitly assign a value to it.

```html
<aura:component>
  <aura:attribute name="opts" type="List" default="['red', 'blue', 'green']" />
  <lightning:tabset>
    <lightning:tab label="View Options">
      <lightning:select name="colors" label="Select a color:">
        <aura:iteration items="{!v.opts}" var="option">
          <option>{! option }</option>
        </aura:iteration>
      </lightning:select>
    </lightning:tab>
  </lightning:tabset>
</aura:component>
```



**Specifications**



