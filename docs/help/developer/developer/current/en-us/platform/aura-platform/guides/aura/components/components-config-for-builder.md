---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2d652b7cf60919c63b610857bb28fec4f8167ad989ca6633a043ec42d31613a1
title: Configure Components for Experience Builder
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/components/components-config-for-builder.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/components-config-for-builder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b9d5f7b3c4b3352957c4c127c2ab2213a84c80c2c9827e6721b717cea8ad53ea
products:
  - Salesforce Platform
---

# Configure Components for Experience Builder

Make your custom Aura components available to drag to the Lightning Components pane in Experience Builder.

**note:** As of Spring ’21, you can build Experience Builder sites using two programming models: the Lightning Web Components model, and the original Aura Components model. The Marketing Website template is based on LWC and can only be used with Lightning web components, not Aura components. Other templates are based on the Aura Components model and can use both Lightning web components and Aura components. See the [Experience Builder Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.communities_dev.meta/communities_dev/) for more information.

## Add a New Interface to Your Component

To appear in Experience Builder, a component must implement the `forceCommunity:availableForAllPageTypes` interface.

Here’s the sample code for a simple “Hello World” component.


```nolang
<aura:component implements="forceCommunity:availableForAllPageTypes" access="global">
    <aura:attribute name="greeting" type="String" default="Hello" access="global" />
    <aura:attribute name="subject" type="String" default="World" access="global" />

    <div style="box">
      <span class="greeting">{!v.greeting}</span>, {!v.subject}!
    </div>
</aura:component>
```

**note:** Mark your resources, such as a component, with `access="global"` to make the resource usable outside of your own org. For example, if you want a component to be usable in an installed package or by a Lightning App Builder user or a Experience Builder user in another org.

You can also create documentation for a component, event, or interface marked `access="global"`. This documentation is automatically displayed in the Component Library of an org that uses or installs your package.

## Add a Design Resource 
Next, add a design resource to your component bundle. A design resource describes the design-time behavior of an Aura component—information that visual tools need to allow adding the component to a page or app. It contains attributes that are available for administrators to edit in Experience Builder.

Adding this resource is similar to adding it for the Lightning App Builder. For more information, see [Configure Components for Lightning Pages and the Lightning App Builder](https://developer.salesforce.com/docs/platform/aura-platform/guide/components-config-for-app-builder.md).

**important:** When you add custom components to your Experience Builder site, they can bypass the object- and field-level security (FLS) you set for the guest user profile. Lightning components don’t automatically enforce [CRUD and FLS ](https://developer.salesforce.com/page/Enforcing_CRUD_and_FLS)when referencing objects or retrieving the objects from an Apex controller. This means that the framework continues to display records and fields for which users don’t have CRUD permissions and FLS visibility. You must manually enforce CRUD and FLS in your Apex controllers. Alternatively, use a base component that implements [Lightning Data Service](https://developer.salesforce.com/docs/platform/aura-platform/data-service/data-service.md).

**See Also**  


-   [Component Bundles](https://developer.salesforce.com/docs/platform/aura-platform/guide/components-bundle.md)
-   [Standard Design Tokens for Experience Builder Sites](https://developer.salesforce.com/docs/platform/aura-platform/tokens/tokens-standard-communities.md)

