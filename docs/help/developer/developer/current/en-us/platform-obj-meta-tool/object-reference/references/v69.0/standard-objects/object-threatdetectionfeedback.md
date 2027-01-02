---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: be229475d0404e93b2a7b7502a291f5d54185ef7afb2f9c70feb6881591d4603
title: ThreatDetectionFeedback
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-threatdetectionfeedback.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-threatdetectionfeedback.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5fe043739ae983c8206125c52d6728bc0b268619e3b509d94f6fc0b54d1fd1dd
products:
  - Salesforce Platform
---
# ThreatDetectionFeedback

Represents feedback provided by a user about a Threat Detection event that occurred in your org. The feedback specifies whether the event was malicious, suspicious, not a threat, or unknown. Each ThreatDetectionFeedback object is associated with one of these Threat Detection storage events: ApiAnomalyEventStore, CredentialStuffingEventStore, ReportAnomalyEventStore, or SessionHijackingEventStore.

## Version

Introduced in API version 49.0.

## Supported Calls

`create()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `update()`, `upsert()`

## Fields

### Response

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Describes the severity of the threat.
- **Possible values:**
  - **Malicious** — Malicious
  - **Not a Threat** — Not a Threat
  - **Suspicious** — Suspicious
  - **Unknown** — Unknown

### ThreatDetectionEventId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Reference to the unique ID of one of these associated Threat Detection storage events:

- [ApiAnomalyEventStore](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/sforce_api_objects_apianomalyeventstore.htm)
- [CredentialStuffingEventStore](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/sforce_api_objects_credentialstuffingeventstore.htm)
- [ReportAnomalyEventStore](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/sforce_api_objects_reportanomalyeventstore.htm)
- [SessionHijackingEventStore](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/sforce_api_objects_sessionhijackingeventstore.htm)

For example, `0fjRM000000005p`.

This is a polymorphic relationship field.
- **Relationship name:** ThreatDetectionEvent
- **Relationship type:** polymorphic
- **Refers to:** ApiAnomalyEventStore, CredentialStuffingEventStore, GuestUserAnomalyEventStore, LoginAnomalyEventStore, ReportAnomalyEventStore, SessionHijackingEventStore, UniversalAnomalyEventStore

### ThreatDetectionFeedbackNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** Auto-generated number used as the unique name for this object.

### UserId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The origin user’s unique ID. For example, `005000000000123`.

This is a polymorphic relationship field.
- **Relationship name:** User
- **Relationship type:** polymorphic
- **Refers to:** [SelfServiceUser](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-selfserviceuser.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### Username

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The origin username in the format of `user@company.com` at the time the object was created.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ThreatDetectionFeedbackFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

