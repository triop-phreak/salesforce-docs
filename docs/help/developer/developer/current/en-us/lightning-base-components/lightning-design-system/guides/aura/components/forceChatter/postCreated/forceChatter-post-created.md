---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0492761ad810e392cae3cfea7b3df530373a43ff09df3d688049607e882e65fa
title: Post Created
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/forceChatter/postCreated/forceChatter-post-created.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/forceChatter-post-created.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d0feaf3836facbe9272ec406572231737ca19426c88133b41dbe1bd3f4c0a979
products:
  - Salesforce Platform
---
# Post Created

**`forceChatter:postCreated`**

Fired when a post is made.


**Develop**


This event is fired when a post is created on the publisher, such as when you post to your profile feed and other feeds, create a poll, or create a question.

Handle the event by adding an `aura:handler` tag and defining a client-side controller action. You can handle this event when using `forceChatter:publisher` and `forceChatter:feed`, or on any page that has a publisher.

This example displays a toast message when a post is created, assuming the component is added to a record page. The toast is displayed when you create a post on the record page.

```xml
<aura:component implements="flexipage:availableForRecordHome" controller="ContactController">
	<aura:handler event="forceChatter:postCreated" action="{!c.handlePostCreated}"/>
	<lightning:notificationsLibrary aura:id="notifLib"/>
</aura:component>
```

This client-side controller displays the toast.

```javascript
handlePostCreated: function(cmp, event, helper) {
     cmp.find('notifLib').showToast({
        "title": "Success!",
        "message": "You just shared a post."
    });
}
```

This event is handled by the `one.app` container. It’s supported in Lightning Experience, the Salesforce mobile app, and Aura-based Experience Builder sites.



**Specifications**

## Attributes

| Name         | Description                                    | Type   | Default | Required |
| ------------ | ---------------------------------------------- | ------ | ------- | -------- |
| `feedItemId` | The ID of the feed item that has been created. | string |         |          |


