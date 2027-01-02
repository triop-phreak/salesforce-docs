---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c7ad773cacadbabd75d7d8624f0614af576f7b4eb957bd646104c5a1a7914c58
title: ActiveFeatureLicenseMetric
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-activefeaturelicensemetric.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-activefeaturelicensemetric.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 441a741c590749a59f1c058afe8b4942f436e091cdf4ca9bdd3f5544e4d4b98b
products:
  - Salesforce Platform
---
# ActiveFeatureLicenseMetric

Represents the number of active, assigned, and purchased feature licenses in the org.

## Version

Introduced in API version 52.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Fields

### ActiveUserCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Number of users assigned this feature license who have logged in within the last 30 days.

### AssignedUserCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Number of users assigned this feature license.

### FeatureType

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** Type of feature license.
- **Possible values:**
  - **AvantgoUser** — AvantgoUser — AvantGo User
  - **ChatterAnswersUser** — ChatterAnswersUser — Chatter Answers User
  - **InteractionUser** — InteractionUser — Flow User
  - **JigsawProspectingUser** — JigsawProspectingUser — Data.com User
  - **KnowledgeUser** — KnowledgeUser — Knowledge User
  - **LiveAgentUser** — LiveAgentUser — Chat User
  - **MarketingUser** — MarketingUser — Marketing User
  - **MobileUser** — MobileUser — Apex Mobile User
  - **OfflineUser** — OfflineUser — Offline User
  - **SFContentUser** — SFContentUser — Salesforce CRM Content User
  - **SiteforceContributorUser** — SiteforceContributorUser — Site.com Contributor User
  - **SiteforcePublisherUser** — SiteforcePublisherUser — Site.com Publisher User
  - **SupportUser** — SupportUser — Service Cloud User
  - **WirelessUser** — WirelessUser — Wireless User
  - **WorkDotComUserFeature** — WorkDotComUserFeature — WDC User

### MetricsDate

- **Type:** date
- **Properties:** Filter, Group, Sort
- **Description:** Date that feature license metrics were collected.

### TotalLicenseCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of feature licenses in the organization.

