---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7facb81f2d282ddda91d15d5034cdd5bf8fd6f38d45c93137018df5fb0c7d746
title: Notifications (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/forceCommunity/notifications/forceCommunity-notifications.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/forceCommunity-notifications.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c3f814548a5c5071be9bcff273558aa62b332f696e022f18b79397648d7f1670
products:
  - Salesforce Platform
---
# Notifications (Beta)

**`forceCommunity:notifications`**

Notifications lets your members receive notifications wherever they are working, whether in their communities or in their apps. Members receive notifications on any screen—mobile, tablet, and desktop. All events that trigger notifications (@mentions and group posts) are supported. When a member clicks a notification, the originating detail page or other appropriate location is displayed for seamless collaboration across communities and apps.

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App


**Develop**


A `forceCommunity:notifications` component represents a Notifications icon. Notifications alert users when key events occur, such as when they are mentioned in Chatter posts. This component is supported for Lightning Experience, the Salesforce mobile app, and Experience Builder sites. Use this component inside the template header only.

```xml
<aura:component>
    <forceCommunity:notifications/>
</aura:component>
```

Notifications let users receive notifications wherever they are working, whether in their Lightning sites, or in their apps. All events that trigger notifications (@mentions and group posts) are supported. Users can even trigger notifications on record feeds For example, an internal user can trigger a notification from the Salesforce org by @mentioning an external user on a lead or opportunity.

Here’s an example custom theme layout component that includes `forceCommunity:notifications`.

```xml
<aura:component implements="forceCommunity:themeLayout" access="global" description="Sample Custom Theme Layout">
    <aura:attribute name="search" type="Aura.Component[]" required="false"/>
    <aura:attribute name="profileMenu" type="Aura.Component[]" required="false"/>
    <aura:attribute name="navBar" type="Aura.Component[]" required="false"/>
    <aura:attribute name="newHeader" type="Aura.Component[]" required="false"/>
    <div>
        <div class="notifications">
            <forceCommunity:notifications/>
        </div>
        <div class="searchRegion">
            {!v.search}
        </div>
        <div class="profileMenuRegion">
            {!v.profileMenu}
        </div>
        <div class="navigation">
            {!v.navBar}
        </div>
        <div class="newHeader">
            {!v.newHeader}
        </div>
        <div class="mainContentArea">
            {!v.body}
        </div>
    </div>
</aura:component>
```



**Specifications**



