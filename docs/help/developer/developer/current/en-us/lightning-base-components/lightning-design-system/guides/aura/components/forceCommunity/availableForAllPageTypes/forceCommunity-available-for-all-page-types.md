---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c34f0f7b2e8d17600b61f7be791ca63d8d496e8578d899d04580a4d63748c039
title: Available For All Page Types
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/forceCommunity/availableForAllPageTypes/forceCommunity-available-for-all-page-types.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/forceCommunity-available-for-all-page-types.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b4cfd23b868b257bf69ee12c9d1b4efd77295f981dad78289594d6ca71d55109
products:
  - Salesforce Platform
---
# Available For All Page Types

**`forceCommunity:availableForAllPageTypes`**

Enables a component for drag and drop in the Lightning Components panel in Experience Builder.


**Develop**


To appear in Experience Builder, a component must implement the `forceCommunity:availableForAllPageTypes` interface.

Here's the sample code for a simple "Hello World" component.

```xml
<aura:component implements="forceCommunity:availableForAllPageTypes" access="global">
    <aura:attribute name="greeting" type="String" default="Hello" access="global" />
    <aura:attribute name="subject" type="String" default="World" access="global" />

    <div style="box">
      <span class="greeting">{!v.greeting}</span>, {!v.subject}!
    </div>
</aura:component>
```

Mark your resources, such as a component, with `access="global"` to make the resource usable outside of your own org. For example, if you want a component to be usable in an installed package or by a Lightning App Builder user or an Experience Builder user in another org.

Next, add a design resource to your component bundle. A design resource describes the design-time behavior of an Aura component—information that visual tools need to allow adding the component to a page or app. It contains attributes that are available for administrators to edit in Experience Builder.

```xml
<design:component label="Hello World">
    <design:attribute name="subject" label="Subject" description="Name of the person you want to greet" />
    <design:attribute name="greeting" label="Greeting" />
</design:component>
```

When you add custom components to your Experience Builder site, they can bypass the object- and field-level security (FLS) you set for the guest user profile. Aura components don’t automatically enforce CRUD and FLS when referencing objects or retrieving the objects from an Apex controller. This means that the framework continues to display records and fields for which users don’t have CRUD permissions and FLS visibility. You must manually enforce CRUD and FLS in your Apex controllers.

For more information, see [Using Components](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/components_using_intro.htm?search_text=forceCommunity:availableForAllPageTypes) in the Lightning Aura Components Developer Guide.



**Specifications**


![No specifications to show](https://developer.salesforce.com/media/no-specs.png)



