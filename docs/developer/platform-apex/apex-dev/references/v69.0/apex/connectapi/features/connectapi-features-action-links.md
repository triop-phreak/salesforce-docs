---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9288989e5ec57493f894a89a2e2310233f8abdc54d77c4fddb8cb89de3168b0b
title: Working with Action Links
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/connectapi/features/connectapi-features-action-links.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-features-action-links.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dd9b987aa5fea813dd74d96c3acb1cf013974a2013fc3386e98d0ba045eaaf21
products:
  - Salesforce Platform
---

# Working with Action Links

An action link is a button on a feed element. Clicking an action link can take a user to a Web page, initiate a file download, or invoke an API call to Salesforce or to an external server. An action link includes a URL and an HTTP method, and can include a request body and header information, such as an OAuth token for authentication. Use action links to integrate Salesforce and third-party services into the feed so that users can drive productivity and accelerate innovation.

## Workflow

This feed item contains one action link group with one visible action link, **Join**.

![Join action link on a feed item](https://developer.salesforce.com/media/apex-dev/actionlinks_join.png)

The workflow to create and post action links with a feed element:

1.  (Optional) Create an [action link template](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-features-action-links-overview.md#action-link-templates).
2.  Call [`ConnectApi.ActionLinks.createActionLinkGroupDefinition(communityId, actionLinkGroup)`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_ActionLinks_static_methods.htm#apex_ConnectAPI_ActionLinks_createActionLinkGroupDefinition_1) to define an action link group that contains at least one action link.
3.  Call [`ConnectApi.ChatterFeeds.postFeedElement(communityId, feedElement)`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_ChatterFeeds_static_methods.htm#apex_ConnectAPI_ChatterFeeds_postFeedElement_3) to post a feed element and associate the action link with it.

Use these methods to work with action links.

| ConnectApi Method                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Task                                                                                                                                                                                                         |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [`ActionLinks.createActionLinkGroupDefinition​(communityId, actionLinkGroup)`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_ActionLinks_static_methods.htm#apex_ConnectAPI_ActionLinks_createActionLinkGroupDefinition_1)<br/>[`ActionLinks.deleteActionLinkGroupDefinition(communityId, actionLinkGroupId)`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_ActionLinks_static_methods.htm#apex_ConnectAPI_ActionLinks_deleteActionLinkGroupDefinition_1)<br/>[`ActionLinks.getActionLinkGroupDefinition(communityId, actionLinkGroupId)`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_ActionLinks_static_methods.htm#apex_ConnectAPI_ActionLinks_getActionLinkGroupDefinition_1) | Create an action link group definition. To associate an action link group with a feed element, first create an action link group definition. Then post a feed element with an associated actions capability. |
| [`ChatterFeeds.postFeedElement(communityId, feedElement)`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_ChatterFeeds_static_methods.htm#apex_ConnectAPI_ChatterFeeds_postFeedElement_3)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Post a feed element with an associated actions capability. Associate up to 10 action link groups with a feed element.                                                                                        |
| [`ActionLinks.getActionLink(communityId, actionLinkId)`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_ActionLinks_static_methods.htm#apex_ConnectAPI_ActionLinks_getActionLink_1)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Get information about an action link, including state for the context user.                                                                                                                                  |
| [`ActionLinks.getActionLinkGroup(communityId, actionLinkGroupId)`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_ActionLinks_static_methods.htm#apex_ConnectAPI_ActionLinks_getActionLinkGroup_1)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Get information about an action link group including state for the context user.                                                                                                                             |
| [`ActionLinks.getActionLinkDiagnosticInfo(communityId, actionLinkId)`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_ActionLinks_static_methods.htm#apex_ConnectAPI_ActionLinks_getActionLinkDiagnosticInfo_1)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Get diagnostic information returned when an action link executes. Diagnostic information is given only for users who can access the action link.                                                             |
| [`ChatterFeeds.getFeedElementsFromFeed()`](https://developer.salesforce.com/docs/platform/apex-dev/references/examples/connectapi-examples-get-feed-elements.md#get-feed-elements-from-a-feed)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Get the feed elements from a specified feed type. If a feed element has action links associated with it, the action links data is returned in the feed element’s associated actions capability.              |

- **[Action Links Overview, Authentication, and Security](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-features-action-links-overview.md)**


    Learn about Apex action links security, authentication, labels, and errors.

- **[Action Links Use Case](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-features-action-links-use-cases.md)**


    Use action links to integrate Salesforce and third-party services with a feed. An action link can make an HTTP request to a Salesforce or third-party API. An action link can also download a file or open a web page. This topic contains an example use case.

**See Also**

- [Define an Action Link and Post with a Feed Element](https://developer.salesforce.com/docs/platform/apex-dev/references/examples/connectapi-examples-define-post-action-link.md)
- [Define an Action Link in a Template and Post with a Feed Element](https://developer.salesforce.com/docs/platform/apex-dev/references/examples/connectapi-examples-define-post-action-link-template.md)
