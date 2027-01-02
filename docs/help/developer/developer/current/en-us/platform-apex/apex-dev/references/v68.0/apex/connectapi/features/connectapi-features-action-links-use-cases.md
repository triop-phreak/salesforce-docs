---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e5fe1f473a1d1fd25953a120906b8e779a2b7528ba56c02dfb3a6afef1808939
title: Action Links Use Case
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/connectapi/features/connectapi-features-action-links-use-cases.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-features-action-links-use-cases.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 26113242205b81b968ac695c39688fb5e2c65ff49ca5c01ef5500c8ad1714732
products:
  - Salesforce Platform
---

# Action Links Use Case

Use action links to integrate Salesforce and third-party services with a feed. An action link can make an HTTP request to a Salesforce or third-party API. An action link can also download a file or open a web page. This topic contains an example use case.

## Start a Video Chat from the Feed

Suppose that you work as a Salesforce developer for a company that has a Salesforce org and an account with a fictional company called “VideoChat.” Users have been saying they want to do more from their mobile devices. You’re asked to create an app that lets users create and join video chats directly from their mobile device.

When a user opens the VideoChat app in Salesforce, they’re asked to name the video chat room and invite either a group or individual users to the video chat room. When the user clicks **OK**, the VideoChat app launches the video chat room and posts a feed item to the selected group or users asking them to **Please join the video chat** by clicking an action link labeled **Join**. When an invitee clicks **Join**, the action link opens a web page containing the video chat room.

![Approve and Reject action links](https://developer.salesforce.com/media/apex-dev/actionlinks_join.png)

As a developer thinking about how to create the action link URL, you come up with these requirements:

1.  When a user clicks **Join**, the action link URL has to open the video chat room they were invited to.
2.  The action link URL has to tell the video chat room who’s joining.

To dynamically create the action link URLs, you create an action link template in Setup.

For the first requirement, you create a `{!Bindings.roomId}` binding variable in the `Action URL` template field. When the user clicks **OK** to create the video chat room, your Apex code generates a unique room ID. The Apex code uses that unique room ID as the binding variable value when it instantiates the action link group, associates it with the feed item, and posts the feed item.

For the second requirement, the action link must include the user ID. Action links support a predefined set of context variables. When an action link is invoked, Salesforce substitutes the variables with values. Context variables include information about who clicked the action link and in what context it was invoked. You decide to include a `{!userId}` context variable in the `Action URL` so that when a user clicks the action link in the feed, Salesforce substitutes the user’s ID and the video chat room knows who’s entering.

This is the action link template for the **Join** action link.

![Context variable and binding variables in Action URL field in Setup. ](https://developer.salesforce.com/media/apex-dev/actionlinks_join_template.png)

Every action link must be associated with an action link group. The group defines properties shared by all the action links associated with it. Even if you’re using a single action link (as in this example) it must be associated with a group. The first field of the action link template is `Action Link Group Template`, which in this case is **Video Chat**, which is the action link group template the action link template is associated with.

![action link group template](https://developer.salesforce.com/media/apex-dev/actionlinks_join_group_template.png)

.

**See Also**

- [Action Links Overview, Authentication, and Security](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-features-action-links-overview.md)
