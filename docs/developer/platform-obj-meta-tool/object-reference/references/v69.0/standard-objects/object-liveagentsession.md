---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e71598cef94099e7356c7f6037515e31041f918268b564ea3364dc91c313ac3b
title: LiveAgentSession
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-liveagentsession.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-liveagentsession.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9e602a6a4e7138541f30de355a447aeb728d2ab2665b0ae9aeb82efd61eb1408
products:
  - Salesforce Platform
---
# LiveAgentSession

This object is automatically created for each Chat session and stores information about the session.

**note:** Standard fields for the LiveAgentSession object can only be modified if your administrator has given you editing permissions for these records.

## Version

Introduced in API version 28.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`

## Fields

### AgentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** ID of the agent associated with the session.
- **Relationship name:** Agent
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### ChatReqAssigned

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The number of chat requests that were assigned to an agent during a session.

### ChatReqDeclined

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The number of chat requests that were declined by an agent during a session.

### ChatReqEngaged

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The number of chats in which an agent was engaged during a session.

### ChatReqTimedOut

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The number of chat requests that timed out in an agent’s queue during a session.

### LoginTime

- **Type:** datetime
- **Properties:** Create, Filter, Sort, Update
- **Description:** The date and time an agent logged in during the session.

### LogoutTime

- **Type:** datetime
- **Properties:** Create, Filter, Sort, Update
- **Description:** The date and time an agent logged out during a session.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the session.

### NumFlagLoweredAgent

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 35.0
- **Description:** The number of assistance flags lowered by the agent.

### NumFlagLoweredSupervisor

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 35.0
- **Description:** The number of assistance flags lowered by the supervisor.

### NumFlagRaised

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 35.0
- **Description:** The number of assistance flags raised by the agent.

### TimeAtCapacity

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The amount of time an agent spent with the maximum number of chats in his or her queue.

### TimeIdle

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The amount of time an agent spent idle during the session.

### TimeInAwayStatus

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The amount of time an agent spent with a status of “Away” during a session.

### TimeInChats

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The amount of time an agent spent engaged in chats during a session.

### TimeInOnlineStatus

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The amount of time an agent spent with a status of “Online” during a session.

## Usage

Use this object to query and manage chat session records.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [LiveAgentSessionHistory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-liveagentsessionhistory.md)

- [LiveAgentSessionOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [LiveAgentSessionShare](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-liveagentsessionshare.md)

