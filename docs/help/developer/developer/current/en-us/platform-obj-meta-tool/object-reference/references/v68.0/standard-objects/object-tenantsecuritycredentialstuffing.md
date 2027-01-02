---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a4157e7799984fedbdb456d983a153b6f263ca1b50bbd83e9e03689e0403cf3c
title: TenantSecurityCredentialStuffing
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-tenantsecuritycredentialstuffing.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-tenantsecuritycredentialstuffing.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d6235fe156bbe59e1b257b32b26075bed1893eeb78c6d30c6bd9324ce32c3173
products:
  - Salesforce Platform
---
# TenantSecurityCredentialStuffing

Stores when a user successfully logs in to Salesforce during an identified credential stuffing attack. For more information, see [Threat Detection](https://help.salesforce.com/s/articleView?language=en_US&type=5&id=sf.real_time_em_threat_detection.htm). This object is available to Security Center subscribers in API version 53.0 and later.

**note:** Threat Detection is available only for Event Monitoring subscribers.

## Version

Introduced in API version 52.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- This object is read-only.

## Fields

### AcceptLanguage

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** List of HTTP headers that specify the natural language, such as English, that the client understands.

### DetailIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The ID of the individual detail record. This field is unique within your org.

### EventDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date when the hijacking event was reported. For example, 2020-01-20T19:12:26.965Z. Milliseconds are the most granular setting.

### EventIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The unique ID of the event.

### EventName

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The name of the event, which is Credential Stuffing.

### LoginType

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The type of login used to access the session. For the list of possible values, see the LoginType field of [LoginHistory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-loginhistory.md) in the Object Reference.

### LoginUrl

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The URL of the login page. For example, `login.salesforce.com`.

### MetricIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the type of metric that was counted.

### MetricsType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The type of data collected.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the metric for the data collected.

### Score

- **Type:** double
- **Properties:** Create, Filter, idLookup, Nillable, Sort, Update
- **Description:** Indicates that a user successfully logged in to Salesforce during an identified credential stuffing attack. The value of this field is always 1.

### Summary

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** A summary of the threat that caused this event to be created.

### Tenant

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The ID of the tenant that was targeted in the event.

### TenantName

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The name of the tenant that was targeted in the event.

### UserAgent

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** UserAgent used in the HTTP request, post-processed by the server.

### UserIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The origin user’s unique ID.

### Username

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The origin username in the format of user@company.com at the time the event was created.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [TenantSecurityCredentialStuffingChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [TenantSecurityCredentialStuffingFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [TenantSecurityCredentialStuffingHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [TenantSecurityCredentialStuffingOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [TenantSecurityCredentialStuffingShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

