---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f34e9de9531aade5510e4acd3ccb9ce3c5dc0cac25e669f1af0f66976660656b
title: Action Links
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/connect-rest/connect-rest-api/guides/connect-rest-api/features_action_links.md
canonical_url: https://developer.salesforce.com/docs/platform/connect-rest-api/guide/features_action_links.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 951766f029f87f884cb8d51b5e87faa618c1ee567df19a0b8dd68bf5d3bede1c
products:
  - Salesforce Platform
---
# Action Links

An action link is a button on a feed element. Clicking an action link can take a user to a Web page, initiate a file download, or invoke an API call to Salesforce or to an external server. An action link includes a URL and an HTTP method, and can include a request body and header information, such as an OAuth token for authentication. Use action links to integrate Salesforce and third-party services into the feed so that users can drive productivity and accelerate innovation.

## Workflow

This feed item contains one action link group with two action links: **Approve** and **Reject**.

![Approve and Reject action links on a feed item.](https://developer.salesforce.com/media/connect-rest-api/actionlinks_approve.png)

The workflow to create and post action links with a feed element:

1.  (Optional) Create an [action link template](https://developer.salesforce.com/docs/platform/connect-rest-api/guide/features_action_links_overview.md#templates).
2.  Make a request to [/connect/action-link-group-definitions](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-core#tag/Action-Links-Resources) to define an action link group or to instantiate an action link group from a template. An action link group contains at least one action link.
3.  Make a request to [/chatter/feed-elements](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-chatter-feeds#tag/Feed-Elements-Resources) to post a feed element and associate the action link with it.

## Action Links Resources

Use these resources to work with action links.

| Resource                                                                 | HTTP Method                                                                                                                                           | Task                                                                                                                                                                                                                                                                                                                                               |
| ------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/connect/action-link-group-definitions`                                 | [POST](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-core#tag/Action-Links-Resources/operation/postActionLinkGroupDefinitionCollection) | Create an action link group definition. To associate an action link with a feed element, first create an action link group definition. Then post a feed element with an associated actions capability.                                                                                                                                             |
| `/chatter/feed-elements`                                                 | [POST](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-chatter-feeds#tag/Feed-Elements-Resources/operation/postFeedElementCollection)     | Post a feed element with an associated actions capability. Associate up to 10 action link groups with a feed element.                                                                                                                                                                                                                              |
| `/connect/action-links/{actionLinkId}`                                   | [GET](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-core#tag/Action-Links-Resources/operation/getActionLink)                            | Get information about the `status` of an action link. The `status` of the action link in combination with the `labelKey` property of the Action Link Definition Input determines the text that displays in the UI.                                                                                                                                 |
| `/connect/action-links/{actionLinkId}`                                   | [PATCH](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-core#tag/Action-Links-Resources/operation/patchActionLink)                        | Update the `status` of an action link. To trigger the API request for `Api` and `ApiAsync` action links, set the `status` to `PendingStatus`.                                                                                                                                                                                                      |
| `/connect/action-link-group-definitions/{actionLinkGroupId}`             | [GET](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-core#tag/Action-Links-Resources/operation/getActionLinkGroupDefinition)             | Get information about an action link group definition. To get the action link group definition, the client must be the same client app that created the definition and the user must either be the user who created the definition or have View all Data permission.                                                                               |
| `/connect/action-link-group-definitions/{actionLinkGroupId}`             | [DELETE](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-core#tag/Action-Links-Resources/operation/deleteActionLinkGroupDefinition)       | Delete an action link group definition. Deleting an action link group definition removes all references to it from feed elements. To delete the action link group definition, the client must be the same client app that created the definition and the user must either be the user who created the definition or have View all Data permission. |
| `/connect/action-link-groups/{actionLinkGroupId}`                        | [GET](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-core#tag/Action-Links-Resources/operation/getActionLinkGroup)                       | Get information about an action link group including state for the context user.                                                                                                                                                                                                                                                                   |
| `/connect/action-links/{actionLinkId}/diagnostic-info`                   | [GET](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-core#tag/Action-Links-Resources/operation/getActionLinkDiagnostic)                  | Get diagnostic information returned when an action link executes. Diagnostic information is given only for users who can access the action link.                                                                                                                                                                                                   |
| `/chatter/feed-elements/{feedElementId}/capabilities/associated-actions` | [GET](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-chatter-feeds#tag/Feed-Elements-Resources/operation/getAssociatedActionsCapability) | Get all the platform actions associated with a feed element. Action links are a type of platform action.                                                                                                                                                                                                                                           |
| `/chatter/feeds/{feedType}/{userId}/feed-elements`                       | [GET](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-chatter-feeds#tag/Feeds-Resources)                                                  | Get the feed elements of a specified feed type. If a feed element has action links associated with it, the action links data is returned in the associated actions capability.                                                                                                                                                                     |
| `/chatter/feeds/{feedType}/feed-elements`                                | [GET](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-chatter-feeds#tag/Feeds-Resources)                                                  | Get the feed elements of a specified feed type. If a feed element has action links associated with it, the action links data is returned in the associated actions capability.                                                                                                                                                                     |

- **[Action Links Use Cases](https://developer.salesforce.com/docs/platform/connect-rest-api/guide/features_action_links_use_cases.md)**  
  Use action links to integrate Salesforce and third-party services with a feed. An action link can make an HTTP request to a Salesforce or third-party API. An action link can also download a file or open a web page. This topic contains two use case examples.
- **[Action Links Overview, Authentication, and Security](https://developer.salesforce.com/docs/platform/connect-rest-api/guide/features_action_links_overview.md)**  
  Learn about Connect REST API action links security, authentication, labels, and errors.
- **[Example: Define Action Links and Post with a Feed Element](https://developer.salesforce.com/docs/platform/connect-rest-api/guide/quickreference_define_post_action_link.md)**  
  This example defines an action link group, associates the action link group with a feed element, and posts the feed element.
- **[Example: Define Action Links in a Template and Post with a Feed Element](https://developer.salesforce.com/docs/platform/connect-rest-api/guide/quickreference_define_post_action_link_template.md)**  
  This example creates an action link template, instantiates the action link group, and associates the action link group with a feed element and posts the feed element.
- **[Example: Update the Status of an Action Link or Invoke an Action Link](https://developer.salesforce.com/docs/platform/connect-rest-api/guide/quickreference_patch_action_link_status.md)**  
  This example updates the status of an action link or invokes an action link.
- **[Action Links Labels](https://developer.salesforce.com/docs/platform/connect-rest-api/guide/connect_appendices_action_links_labels.md)**  
  Use these labels for action link buttons.
