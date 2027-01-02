---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f0937a5d7850a6b77b1c56da5e71cb4dad54953cb09ea55fedcee4c571fdc83c
title: Feed
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/forceChatter/feed/forceChatter-feed.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/forceChatter-feed.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 47ac2eb606a409299c3c8728830a051bed47164c9facf5ef4dedf525f438c200
products:
  - Salesforce Platform
---
# Feed

**`forceChatter:feed`**

Represents a Chatter Feed.

**For Use In**

Lightning Experience, Experience Builder Sites


**Develop**


A `forceChatter:feed` component represents a feed that's specified by its type. Use the `type` attribute to display a specific feed type. For example, set `type="groups"` to display the feed from all groups the context user either owns or is a member of.

```xml
<aura:component implements="force:appHostable">
    <forceChatter:feed type="groups"/>
</aura:component>
```

You can also display a feed depending on the type selected. This example provides a drop-down menu that controls the type of feed to display

```xml
<aura:component implements="force:appHostable">
    <aura:handler name="init" value="{!this}" action="{!c.doInit}"/>
    <aura:attribute name="options" type="List" />
    <aura:attribute name="type" type="String" default="News" description="The type of feed" access="GLOBAL"/>
    <aura:attribute name="types" type="String[]"
                    default="Bookmarks,Company,DirectMessages,Feeds,Files,Filter,Groups,Home,Moderation,Mute,News,PendingReview,Record,Streams,To,Topics,UserProfile"
                    description="A list of feed types"/>
    <h1>My Feeds</h1>
    <lightning:select aura:id="typeSelect" onchange="{!c.onChangeType}" label="Type" name="typeSelect">
        <aura:iteration items="{!v.options}" var="item">
            <option text="{!item.label}" value="{!item.value}" selected="{!item.selected}"/>
        </aura:iteration>
    </lightning:select>
    <div aura:id="feedContainer" class="feed-container">
        <forceChatter:feed />
    </div>
</aura:component>
```

The `types` attribute specifies the feed types, which are set on the `lightning:select` component during component initialization. When a user selects a feed type, the feed is dynamically created and displayed.

```javascript
({
  // Handle component initialization
  doInit: function (component, event, helper) {
    var type = component.get("v.type");
    var types = component.get("v.types");
    var opts = new Array();

    // Set the feed types on the lightning:select component
    for (var i = 0; i < types.length; i++) {
      opts.push({
        label: types[i],
        value: types[i],
        selected: types[i] === type,
      });
    }
    component.set("v.options", opts);
  },

  onChangeType: function (component, event, helper) {
    var typeSelect = component.find("typeSelect");
    var type = typeSelect.get("v.value");
    component.set("v.type", type);

    // Dynamically create the feed with the specified type
    $A.createComponent("forceChatter:feed", { type: type }, function (feed) {
      var feedContainer = component.find("feedContainer");
      feedContainer.set("v.body", feed);
    });
  },
});
```

The feed component is supported for Lightning Experience and Experience Builder sites based on the Customer Service, Customer Account Portal, Partner Central, and Build Your Own templates.

For a list of feed types, see the [Chatter REST API Developer's Guide](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/features_feeds_feed_elements.htm).



**Specifications**



