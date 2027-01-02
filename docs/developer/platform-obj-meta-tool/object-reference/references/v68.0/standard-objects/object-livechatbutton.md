---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 39db0b67441deb12115d1e9ca73159e84657260d1de2d2e42167c7b4bde6d300
title: LiveChatButton
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-livechatbutton.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-livechatbutton.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7dfaee8914c303ddcaab14f97941182047bd3e0032d380d96ed4cf7ff010bfcd
products:
  - Salesforce Platform
---
# LiveChatButton

Represents a button that allows visitors to request chats with Chat users.

## Version

Introduced in API version 24.0.

## Supported Calls

`create()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### Animation

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 28.0
- **Description:** The type of animation used when an automated chat invitation appears on-screen. For automated chat invitations only.
- **Possible values:**
  - **Appear** — Appear
  - **Custom** — Custom
  - **Fade** — Fade
  - **Slide** — Slide

### AutoGreeting

- **Type:** textarea
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 29.0
- **Description:** The text that is automatically sent from an agent to a visitor when a chat session starts.

  **note:** A greeting message in the `AutoGreeting` field of the LiveChatButton object overrides individual users’ greeting messages in the `AutoGreeting` field in the LiveChatUserConfig object.

### ChasitorIdleTimeout

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 35.0
- **Description:** The amount of time a customer has to respond to an agent message before the chat times out.

### ChasitorIdleTimeoutWarning

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 35.0
- **Description:** The amount of time a customer has to respond to an agent message before a warning appears and a timer begins a countdown. This value must be shorter than the `ChasitorIdleTimeout` value. We recommend at least 30 seconds shorter.

### ChatPageId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The record ID of the custom VisualForce page that contains the custom chat window code.

This field is a relationship field.
- **Relationship name:** ChatPage
- **Relationship type:** relationship
- **Refers to:** [ApexPage](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apexpage.html)

### CustomAgentName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 29.0
- **Description:** The custom name of the agent associated with the button.

  **note:** A custom agent name in the `CustomAgentName` field of the LiveChatButton object overrides individual users’ custom agent name in the `CustomAgentName` field in the LiveChatUserConfig object.

### CustomRoutingClassId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 29.0
- **Relationship name:** CustomRoutingClass
- **Relationship type:** relationship
- **Refers to:** [ApexClass](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apexclass.html)

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object’s name in a managed package and the changes are reflected in a subscriber’s organization.

  **note:** When creating large sets of data, always specify a unique `DeveloperName` for each record. If no `DeveloperName` is specified, performance may slow while Salesforce generates one for each record.

### HasQueue

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Determines whether or not to allow queing incoming chat requests until an agent is available.

The default value is `false`.
- **Default value:** false

### InviteEndPosition

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 28.0
- **Description:** The position on screen where an automated chat invitation’s animation ends.

For automated chat invitations only.
- **Possible values:**
  - **Bottom** — Bottom
  - **BottomLeft** — BottomLeft
  - **BottomRight** — BottomRight
  - **Center** — Center
  - **Left** — Left
  - **Right** — Right
  - **Top** — Top
  - **TopLeft** — TopLeft
  - **TopRight** — TopRight

  **note:** You don’t need to select an end position for your automated chat invitation if you use a custom animation.

### InviteImageId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 28.0
- **Description:** The record ID of the static image resource displayed on your automated chat invitation. For automated chat invitations only.

This field is a relationship field.
- **Relationship name:** InviteImage
- **Relationship type:** relationship
- **Refers to:** [StaticResource](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-staticresource.html)

### InviteStartPosition

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 28.0
- **Description:** The position on screen where an automated chat invitation’s animation begins.

For automated chat invitations only.
- **Possible values:**
  - **Bottom** — Bottom
  - **BottomLeft** — BottomLeft
  - **BottomLeftBottom** — BottomLeftBottom
  - **BottomLeftLeft** — BottomLeftLeft
  - **BottomRight** — BottomRight
  - **BottomRightBottom** — BottomRightBottom
  - **BottomRightRight** — BottomRightRight
  - **Left** — Left
  - **Top** — Top
  - **Right** — Right
  - **TopLeft** — TopLeft
  - **TopLeftLeft** — TopLeftLeft
  - **TopLeftTop** — TopLeftTop
  - **TopRight** — TopRight — Top Right
  - **TopRightRight** — TopRightRight
  - **TopRightTop** — TopRightTop

  **note:** You don’t need to select a start position for your automated chat invitation if you use a custom animation.

### IsActive

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 28.0
- **Description:** For automated chat invitations, specifies whether an automated chat invitation is active or not.

The default value is `false`.
- **Default value:** false

### IsRoutingFlowEnabled

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 52.0
- **Description:** Specifies whether routing flow is enabled or not.

The default value is `false`.
- **Default value:** false

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The language of the chat.
- **Possible values:**
  - **da** — da — Danish
  - **de** — de — German
  - **en_US** — en_US — English
  - **es** — es — Spanish
  - **es_MX** — es_MX — Spanish (Mexico)
  - **fi** — fi — Finnish
  - **fr** — fr — French
  - **it** — it — Italian
  - **ja** — ja — Japanese
  - **ko** — ko — Korean
  - **nl_NL** — nl_NL — Dutch
  - **no** — no — Norwegian
  - **pt_BR** — pt_BR — Portuguese (Brazil)
  - **ru** — ru — Russian
  - **sv** — sv — Swedish
  - **th** — th — Thai
  - **zh_CN** — zh_CN — Chinese (Simplified)
  - **zh_TW** — zh_TW — Chinese (Traditional)

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Label for the chat button.

### NumberOfReroutingAttempts

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 30.0
- **Description:** Specifies the number of times a chat request can be rerouted to available agents if all agents reject the chat request.

### OfflineImageId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The record ID of the static image resource that is displayed when the button is offline (inactive).

This field is a relationship field.
- **Relationship name:** OfflineImage
- **Relationship type:** relationship
- **Refers to:** [StaticResource](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-staticresource.html)

### OnlineImageId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The record ID of the static image resource that is displayed when the button is online (active).

This field is a relationship field.
- **Relationship name:** OnlineImage
- **Relationship type:** relationship
- **Refers to:** [StaticResource](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-staticresource.html)

### OptionsCustomRoutingIsEnabled

- **Type:** boolean

### OptionsHasChasitorIdleTimeout

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** Specifies whether Customer Time-Out is enabled.

### OptionsHasCustomLogic

- **Type:** boolean

### OptionsHasInviteAfterAccept

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 29.0
- **Description:** Specifies whether an automated chat invitation can be sent to a customer after that customer has accepted a prior automated chat invitation (`true`) or not (`false`). For automated chat invitations only.

### OptionsHasInviteAfterReject

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 29.0
- **Description:** Specifies whether an automated chat invitation can be sent to a customer after that customer has rejected a prior automated chat invitation (`true`) or not (`false`). For automated chat invitations only.

### OptionsHasRerouteDeclinedRequest

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** Specifies whether a chat request that has been rejected by all available agents should be rerouted to available agents again (`true`) or not (`false`).

### OptionsIsAutoAccept

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 30.0
- **Description:** Specifies whether a chat request should be automatically accepted by the agent it’s assigned to (`true`) or not `false`). For chat buttons and automated chat invitations with `RoutingType` set to `Most Available` or `Least Active`.

### OptionsIsInviteAutoRemove

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 29.0
- **Description:** Specifies whether an automated chat invitation should be automatically removed from the screen after a certain amount of time (`true`) or not (`false`). For automated chat invitations only.

### OverallQueueLength

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The maximum number of chat requests allowed to queue.

### PerAgentQueueLength

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The maximum number of chat requests allowed to queue for each agent with the required skill.

### PostchatPageId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The record ID of the custom VisualForce page displayed when the chat ends.

This field is a relationship field.
- **Relationship name:** PostchatPage
- **Relationship type:** relationship
- **Refers to:** [ApexPage](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apexpage.html)

### PostchatUrl

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The URL the user is directed to after the chat ends.

### PrechatFormPageId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The record ID of the custom VisualForce page displayed before the chat begins.

This field is a relationship field.
- **Relationship name:** PrechatFormPage
- **Relationship type:** relationship
- **Refers to:** [ApexPage](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apexpage.html)

### PrechatFormUrl

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The URL the user is directed to before the chat begins.

### PushTimeout

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The number of seconds an agent has to answer a chat request before it’s routed to the next available agent.

### QueueId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 36.0
- **Description:** The record ID of the queue used for this chat button.

This field is a relationship field.
- **Relationship name:** Queue
- **Relationship type:** relationship
- **Refers to:** Queue

### RoutingConfigurationId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 44.0
- **Description:** The record ID of the routing configuration used for this chat button.

This field is a relationship field.
- **Relationship name:** RoutingConfiguration
- **Relationship type:** relationship
- **Refers to:** [QueueRoutingConfig](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-queueroutingconfig.html)

### RoutingFlowId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 52.0
- **Relationship name:** RoutingFlow
- **Relationship type:** relationship
- **Refers to:** FlowDefinition

### RoutingType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** How chat requests are routed to agents. The values are:
- **Possible values:**
  - **Choice** — Choice — Incoming chat requests are added to the queue in Live Agent in the Salesforce console and are available to any agent with the required skill.
  - **Least Active** — Least Active — Incoming chats are routed to the agent with the required skill who has the fewest active chats.
  - **Most Available** — Most Available — Incoming chats are routed to the agent with the required skill and the greatest difference between chat capacity and active chat sessions. For example, if Agent A and Agent B each have a chat capacity of five, and Agent A has three active chat sessions while Agent B has one, incoming chats will be routed to Agent B.
  - **Omni** — Omni — Incoming chats are routed using Omni-Channel queues.

### SiteId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The record ID of the site used for loading static resources and custom VisualForce pages.

This field is a relationship field.
- **Relationship name:** Site
- **Relationship type:** relationship
- **Refers to:** [Site](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-site.html)

### SkillId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The record ID of the skill used to route incoming chat requests. To associate multiple skills with a chat button, reference one skill in the `SkillId` field and use LiveChatButtonSkill junction objects for the remaining skills.

This field is a relationship field.
- **Relationship name:** Skill
- **Relationship type:** relationship
- **Refers to:** [Skill](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-skill.html)

### TimeToRemoveInvite

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 28.0
- **Description:** The number of seconds an automated invitation stays on-screen before it is automatically removed. For automated chat invitations only.

### Type

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Introduced:** API version 28.0
- **Description:** The type of element to display to customers.
- **Possible values:**
  - **Invite** — Invite — Automated invitation
  - **Standard** — Standard — Chat button

### WindowLanguage

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The language used for standard chat windows. Custom chat windows use the language of the user’s browser.
- **Possible values:**
  - **da** — da — Danish
  - **de** — de — German
  - **en_US** — en_US — English
  - **es** — es — Spanish
  - **es_MX** — es_MX — Spanish (Mexico)
  - **fi** — fi — Finnish
  - **fr** — fr — French
  - **it** — it — Italian
  - **ja** — ja — Japanese
  - **ko** — ko — Korean
  - **nl_NL** — nl_NL — Dutch
  - **no** — no — Norwegian
  - **pt_BR** — pt_BR — Portuguese (Brazil)
  - **ru** — ru — Russian
  - **sv** — sv — Swedish
  - **th** — th — Thai
  - **zh_CN** — zh_CN — Chinese (Simplified)
  - **zh_TW** — zh_TW — Chinese (Traditional)

## Usage

Use this object to query and manage chat buttons and automated chat invitations.

