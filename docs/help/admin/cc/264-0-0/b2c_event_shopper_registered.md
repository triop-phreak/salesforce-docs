---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fb2fbacadb8a409a60520a0be8e1bde76b68745aa1a0d5a0242febfc431e4465
title: Shopper Registered Event
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_event_shopper_registered.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_event_shopper_registered.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ee4ebc29700568ae29225f23f65b1a2bc248572dd7190d4fa6498d1503daf9d6
description: B2C Commerce fires a shopper registered event when a new customer profile is successfully created and committed. This event contains core customer information needed by external systems. Unlike replication events, which operate at the organization level, the shopper registered event is site-specific, so you can register and route it independently for each site.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Shopper Registered Event

B2C Commerce fires a shopper registered event when a new customer profile is successfully created and committed. This event contains core customer information needed by external systems. Unlike replication events, which operate at the organization level, the shopper registered event is site-specific, so you can register and route it independently for each site.

**Available in:** B2C Commerce release 26.7 and later.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

## Event ID

The B2C Commerce shopper registered event uses this event ID.

| Event ID | Description | When fired |
| --- | --- | --- |
| `sf.cc.shopper.registered` | Shopper registered successfully | When a customer profile is successfully created and the transaction is committed |

## HTTP headers

The shopper registered event uses the standard B2C Commerce platform headers documented in [Common HTTP Headers for B2C Commerce Events](https://help.salesforce.com/s/articleView?id=cc.b2c_event_common_headers.htm&release=264.0.0&type=5 "Every B2C Commerce event includes the same set of standard x-sf-cc-* headers, so your connector can identify and correlate events consistently regardless of the event type."), with `x-sf-cc-event-id` set to `sf.cc.shopper.registered`.

## JSON body structure

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `customerId` | string | Yes | Unique identifier (UUID) for the customer |
| `registrationDate` | string | Yes | ISO-8601 timestamp when the customer was created |
| `loginId` | string | Yes | Customer's login identifier |
| `customerNo` | string | Yes | Customer number assigned by B2C Commerce |
| `email` | string | No | Customer's email address (included if profile exists and email isn’t blank) |
| `firstName` | string | No | Customer's first name (included if profile exists and first name isn’t blank) |
| `lastName` | string | No | Customer's last name (included if profile exists and last name isn’t blank) |
| `phoneMobile` | string | No | Customer's mobile phone number (included if profile exists and phone isn’t blank) |
| `sites` | array of strings | Yes | List of site IDs where the customer is registered. Site names are normalized by stripping the `Sites-` prefix and `-Site` suffix. |

## Example: full shopper registered event

This example shows a full B2C Commerce shopper registered event.

```json

{
"customerId": "abc123-uuid-def456",
"registrationDate": "2026-06-15T10:30:00Z",
"loginId": "john.doe@example.com",
"customerNo": "00000001",
"email": "john.doe@example.com",
"firstName": "John",
"lastName": "Doe",
"phoneMobile": "+1-555-0100",
"sites": ["RefArch", "SiteGenesis"]
}
```

## Example: minimal shopper registered event

This example shows a minimal B2C Commerce shopper registered event.

```json

{
"customerId": "minimal-uuid-123",
"registrationDate": "2026-06-15T10:30:00Z",
"loginId": "john.doe@example.com",
"customerNo": "00000001",
"sites": ["RefArch", "SiteGenesis"]
}
```

## Shopper registered implementation notes

- B2C Commerce fires the event asynchronously after successful customer creation and transaction commit.
- Optional fields are included only if they have non-blank values.
- Site IDs are normalized by removing the `Sites-` prefix and `-Site` suffix (for example, `Sites-RefArch-Site` becomes `RefArch`).
- The event is site-specific, so you can register different connectors for different sites.
- The event is controlled by a feature toggle that's on by default.
- If event serialization or firing fails, the customer creation process still succeeds.

#### See Also

- [Common HTTP Headers for B2C Commerce Events](https://help.salesforce.com/s/articleView?id=cc.b2c_event_common_headers.htm&release=264.0.0&type=5 "Every B2C Commerce event includes the same set of standard x-sf-cc-* headers, so your connector can identify and correlate events consistently regardless of the event type.")
- [B2C Commerce Event Types Reference](https://help.salesforce.com/s/articleView?id=cc.b2c_event_types_reference.htm&release=264.0.0&type=5 "Find the event you want to subscribe to. Each row links to the page that documents the headers, payload, and example for that event.")