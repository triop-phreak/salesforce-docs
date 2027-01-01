---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 3e1e57b7e56cfcd58470729c21bcf31e53607a81f74ce5b8793583131347271d
title: ConnectApi.FeedElementCapabilitiesInput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_feed_element_capabilities.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_feed_element_capabilities.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: b5fdc562a361b7e946f123fb4c844e0b79592a4ba98e59e456336bc3a0ce1252
description: A container for all capabilities that can be included when creating a feed element.
---
# ConnectApi.FeedElementCapabilitiesInput

A container for all capabilities that can be included when creating a feed element.

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| associated​Actions | [ConnectApi.​AssociatedActions​CapabilityInput](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_associated_actions_capability.htm "A list of action link groups to associate with a feed element. To associate an action link group with a feed element, the call must be made from the Apex namespace that created the action link definition. In addition, the user making the call must have created the definition or have View All Data permission.") | Describes actions added to the feed element. | Optional | 33.0 |
| bookmarks | [ConnectApi.​BookmarksCapability​Input](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_bookmarks_capability.htm#apex_connectapi_input_bookmarks_capability "Create or update a bookmark on a feed element.") | Describes bookmarks added to the feed element. | Optional | 32.0 |
| canvas | [ConnectApi.​CanvasCapability​Input](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_canvas_capability.htm#apex_connectapi_input_canvas_capability "Create or update a canvas app associated with a feed element.") | Describes a canvas app added to the feed element. | Optional | 32.0 |
| content | [ConnectApi.​ContentCapability​Input](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_content_capability.htm#apex_connectapi_input_content_capability "Attach or update a file on a comment. Use this class to attach a new file or update a file that has already been uploaded to Salesforce.") | Describes content added to the feed element. **Important:** This class isn’t available for feed posts in version 36.0 and later. In version 36.0 and later, use [ConnectApi.FilesCapabilityInput](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_multiple_content_capability.htm "Attach up to 10 files that have already been uploaded or remove one or more files from a feed element."). | Optional | 32.0–35.0 |
| directMessage | [ConnectApi.​DirectMessage​CapabilityInput](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_direct_message_capability.htm "Create or update the members of a direct message.") | Describes the direct message. | Optional | 39.0 |
| extensions | [ConnectApi.​ExtensionsCapability​Input](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_extensions_capability.htm "Create or update extensions associated with a feed element.") | Describes the extensions associated with the feed element. | Optional | 40.0 |
| feedEntityShare | [ConnectApi.​FeedEntityShare​CapabilityInput](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_feed_entity_share_capability.htm "Share a feed entity with a feed post or comment.") | Describes the feed entity shared with the feed element. | Optional | 39.0 |
| files | [ConnectApi.​FilesCapability​Input](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_multiple_content_capability.htm "Attach up to 10 files that have already been uploaded or remove one or more files from a feed element.") | Describes files attached to the feed element. | Optional | 36.0 |
| link | [ConnectApi.​LinkCapability​Input](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_link_capability.htm#apex_connectapi_input_link_capability "Create or update a link on a feed element.") | Describes a link added to the feed element. | Optional | 32.0 |
| poll | [ConnectApi.​PollCapability​Input](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_poll_capability.htm#apex_connectapi_input_poll_capability "Create, update, or vote on a poll on a feed element.") | Describes a poll added to the feed element. | Optional | 32.0 |
| questionAnd​Answers | [ConnectApi.​QuestionAndAnswers​CapabilityInput](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_question_and_answers_capability.htm#apex_connectapi_input_question_and_answers_capability "Create or edit a question feed element or set the best answer of the existing question feed element.") | Describes a question and answer capability added to the feed element. | Optional | 32.0 |
| status | [ConnectApi.​StatusCapability​Input](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_status_capability.htm "Change the status of a feed post or comment.") | Describes the status of the feed element. | Optional | 44.0 |
| topics | [ConnectApi.​TopicsCapability​Input](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_topics_capability.htm "Assign topics to a feed element.") | Describes topics assigned to the feed element. | Optional | 38.0 |

#### See Also

- [ConnectApi.FeedElementInput](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_feed_element.htm "Feed elements are the top-level items that a feed contains. Feeds are feed element containers.")