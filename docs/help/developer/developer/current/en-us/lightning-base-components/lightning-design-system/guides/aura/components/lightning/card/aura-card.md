---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0b7bb27fd182b358fc3f6c3cd149c8cc55107adebac4dc7de7bd339a57e212b5
title: Card
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/card/aura-card.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-card.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ef31244d1aee4bb7835539c0c70291cd1ceb12a8c5cac310580f8071229e7cda
products:
  - Salesforce Platform
---

# Card

**`lightning:card`**

Cards are used to apply a container around a related grouping of information.

For Aura components only. For LWC development, use [`lightning-card`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-card.html).

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App, Mobile Offline


**Example**





**Develop**


A `lightning:card` applies a stylized container around a grouping of information. The information could be a single item or a group of items such as a related list.

Use the `variant` or `class` attributes to customize the styling.

A `lightning:card` can contain a title, body, actions, and a footer. The title, actions, and footer are optional. You can also provide an icon in the header in front of the title. Actions are displayed on the top corner of the card opposite the title.

To style the card body, use the Lightning Design System helper classes.

When applying Lightning Design System classes or icons, check that they are available in the Lightning Design System release tied to your org. The latest Lightning Design System resources become available only when the new release is available in your org.

This component implements styling from [cards](https://v1.lightningdesignsystem.com/components/cards/) in the Lightning Design System.

Here is an example that specifies a title, icon, footer, and actions. The `actions` attribute passes in a `lightning:button` component.

```html
<aura:component>
  <lightning:card
    title="Card Header"
    iconName="standard:account"
    footer="Card Footer"
  >
    <aura:set attribute="actions">
      <lightning:button label="New" />
    </aura:set>
    <p class="slds-p-horizontal_small">Card Body</p>
  </lightning:card>
</aura:component>
```

The `title` and `footer` attributes are of type `Object`, which means that you can pass in values of `String` or `Component[]` types among some others.

The following example passes in the `title` attribute as a `Component[]` type, also known as a facet. The `Component[]` type is useful if you need to pass in markup to the title or footer. The `title` attribute renders an `<h2>`; element in the DOM, so be sure to use markup that's valid inside `<h2>`, as in the example.

```html
<aura:component>
  <aura:attribute name="name" type="String" default="Your Name" />
  <aura:attribute name="myTitleName" type="Aura.Component[]">
    <div>Hello {! v.name }</div>
  </aura:attribute>
  <lightning:card footer="Card Footer">
    <aura:set attribute="title"> {!v.myTitleName} </aura:set>
    <!-- actions and body markup here -->
  </lightning:card>
</aura:component>
```

To pass in a value of `String` type, you can include it in the `<lightning:card>` tag.

```html
<aura:component>
  <aura:attribute name="myTitle" type="String" default="My Card Title" />
  <lightning:card title="{!v.myTitle}" footer="Card Footer">
    <aura:set attribute="actions">
      <lightning:button label="New" />
    </aura:set>
    <p class="slds-p-horizontal_small">Card Body (custom component)</p>
  </lightning:card>
</aura:component>
```

## Add an Action to the Footer Slot

The card footer is optional and can contain an action to link to another page. If using the card footer, we recommend using a View All link that takes a user to the object list view.

This example adds the View All link to the footer, specifying the `slds-card__footer-action` class on the `<a>` tag. This class makes the footer's click target span the entire width of the card so you can click anywhere in the footer. The class isn't required.

For a View All link, set the href value of the tag to a URL to take the user to the object list view.

```html
<aura:component>
  <aura:attribute name="myTitle" type="String" default="My Card Title" />
  <lightning:card title="{!v.myTitle}">
    <aura:set attribute="footer">
      <div>
        <a class="slds-card__footer-action" href="#"
          >View All
          <span class="slds-assistive-text">Accounts</span>
        </a>
      </div>
    </aura:set>
    <p class="slds-p-horizontal_small">Card Body (custom component)</p>
  </lightning:card>
</aura:component>
```

To navigate to records, list views, and objects in Lightning Experience, Experience Builder sites, and the Salesforce mobile app, use the [`lightning:navigation`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-navigation.html) component. For more information, see [Basic Navigation](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/components_navigation_basic.htm).

## Usage Considerations

Icons are not available in Lightning Out, but they are available in Lightning Components for Visualforce and other experiences.



**Specifications**



