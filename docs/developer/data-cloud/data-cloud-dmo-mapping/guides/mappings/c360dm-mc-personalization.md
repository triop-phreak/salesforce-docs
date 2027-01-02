---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aff234cf59a8e097bd1774ce78fb139fc84268e66931b9bdd6ba9ce0c9874ae3
title: Marketing Cloud Personalization Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-mc-personalization.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-mc-personalization.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 933cdd5e3bbd2889c71f0e2575c3503c649e9fd9a6fd29477b76b2a549dd22d7
products:
  - Data 360
---
# Marketing Cloud Personalization Mappings

When creating a data stream in Data 360 using a Marketing Cloud Personalization (formerly Interaction Studio) starter bundle, the system creates standard mappings for you.

**Available in:** All Editions supported by Data 360. See [Data 360 edition availability](https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&type=5).

**Products:**

- Data 360
- Marketing Cloud Personalization

Event and attribute mappings that aren't included in the data bundle data streams must be defined manually after bundle creation:

- Shopping cart and order line item events
- Custom events
- Custom user attributes

Attributes for standard and custom events are fixed. Event data ingested from Marketing Cloud Personalization into Data 360 is limited to the standard attributes for both standard events and custom events. If you add, delete, or rename attributes in Marketing Cloud Personalization after creating and deploying a Marketing Cloud Personalization data stream, these changes won't be reflected in your data stream.

When ingesting data from Marketing Cloud Personalization, Data 360 creates data lake objects (DLOs) for each starter bundle along with schemas and mappings to Data Model Objects (DMOs). Use these tables to identify how the data is ingested from the DLO and how it's mapped to the DMO within Data 360.

Data for users and four engagement events is ingested. Each is mapped to a separate data stream, and each populates a separate DLO. Events are immutable and appended. Shopping cart and order events both have an event CSV and a line items CSV, which creates two data streams for each event. A total of seven data streams are created, one for users and six for engagement events.

## DLO to DMO Mapping

These data mappings relate to data associated with the Marketing Cloud Personalization connector and how that data connects to DMOs.

## Data Lake Objects to Customer 360 Data Model Mapping

| Data Lake Objects (DLOs) | Customer 360 Data Model Objects                    |
| ------------------------ | -------------------------------------------------- |
| Base Events              | WebsiteEngagement                                  |
| Cart                     | ShoppingCartEngagement                             |
| Cart Events              |                                                    |
| CartItem                 | ShoppingCartProductEngagement                      |
| Cart Events Items        | ShoppingCartEngagement                             |
| Catalog                  | ProductBrowseEngagement                            |
| Catalog Events           | ProductBrowseEngagement                            |
| Consent                  | PrivacyConsentLog                                  |
| Users                    | Individual, EmailContactPoint, PartyIdentification |
| Order                    | ProductOrderEngagement                             |
| Order Events             | ProductOrderEngagement                             |
| OrderItems               | SalesOrderProductEngagement                        |
| Order Line Items         |                                                    |

## Users DLO Mapping

| Field API Name                   | Customer 360 Data Model Objects | Object Field            |
| -------------------------------- | ------------------------------- | ----------------------- |
| profileId\_\_c                   | Individual                      | Id                      |
| profileId\_\_c                   | ContactPointEmail               | Contact Point Email Id  |
| profileId\_\_c                   | ContactPointEmail               | Party                   |
| emailAddress\_\_c                | ContactPointEmail               | EmailAddress            |
| profileId\_\_c                   | PartyIdentification             | Party Identification Id |
| sfmcContactKey\_\_c              | PartyIdentification             | IdentificationNumber    |
| sfmcPartyIdentificationName\_\_c | PartyIdentification             | IdentificationName      |
| sfmcPartyIdentificationType\_\_c | PartyIdentification             | IdentificationType      |
| anonymous\_\_c                   |                                 |                         |
| customerId\_\_c                  |                                 |                         |
| extUserId\_\_c                   |                                 |                         |
| sfUserId\_\_c                    |                                 |                         |
| DataSource\_\_c                  |                                 |                         |
| DataSourceObject\_\_c            |                                 |                         |
| InternalOrganization\_\_c        |                                 |                         |

## Catalog Events DLO Mapping

Catalog events record when a user looks at an item.

| Field API Name                    | Customer 360 Data Model Objects | Object Field              |
| --------------------------------- | ------------------------------- | ------------------------- |
| id\_\_c                           | ProductBrowseEngagement         | Id                        |
| eventTime\_\_c                    | ProductBrowseEngagement         | Created Date              |
| eventTime\_\_c                    | ProductBrowseEngagement         | Engagement Date Time      |
| profileId\_\_c                    | ProductBrowseEngagement         | Individual                |
| emailAddress\_\_c                 |                                 |                           |
| sfmcContactKey\_\_c               |                                 |                           |
| customerId\_\_c                   |                                 |                           |
| action\_\_c                       | ProductBrowseEngagement         | Engagement Channel Action |
| itemAction\_\_c                   |                                 |                           |
| flagPageView\_\_c                 |                                 |                           |
| sourceChannel\_\_c                | ProductBrowseEngagement         | Engagement Channel Type   |
| sourceLocale\_\_c                 | ProductBrowseEngagement         | Device Locale             |
| sourcePageType\_\_c               |                                 |                           |
| sourceUrl\_\_c                    | ProductBrowseEngagement         | Product View URL          |
| sourceUrlReferrer\_\_c            | ProductBrowseEngagement         | Referrer URL              |
| sourceDevice\_\_c                 |                                 |                           |
| sourceOperatingSystem\_\_c        |                                 |                           |
| sourceOperatingSystemVersion\_\_c |                                 |                           |
| sourceApplication\_\_c            |                                 |                           |
| sourceApplicationVersion\_\_c     |                                 |                           |
| catalogItemType\_\_c              | ProductBrowseEngagement         | Product                   |
| catalogItemId\_\_c                |                                 |                           |
| EventDate\_\_c                    |                                 |                           |
| DataSource\_\_c                   |                                 |                           |
| DataSourceObject\_\_c             |                                 |                           |
| InternalOrganization\_\_c         |                                 |                           |

## Order Events DLO Mapping

Order events record when a user completes a transaction.

| Field API Name                    | Customer 360 Data Model Objects | Object Field              |
| --------------------------------- | ------------------------------- | ------------------------- |
| id\_\_c                           | ProductOrderEngagement          | Id                        |
| eventTime\_\_c                    | ProductOrderEngagement          | Created Date              |
| eventTime\_\_c                    | ProductOrderEngagement          | Engagement Date Time      |
| profileId\_\_c                    | ProductOrderEngagement          | Individual                |
| emailAddress\_\_c                 |                                 |                           |
| sfmcContactKey\_\_c               |                                 |                           |
| customerId\_\_c                   |                                 |                           |
| action\_\_c                       | ProductOrderEngagement          | Engagement Channel Action |
| itemAction\_\_c                   |                                 |                           |
| flagPageView\_\_c                 |                                 |                           |
| sourceChannel\_\_c                | ProductOrderEngagement          | Engagement Channel Type   |
| sourceLocale\_\_c                 | ProductOrderEngagement          | Device Locale             |
| sourcePageType\_\_c               |                                 |                           |
| sourceUrl\_\_c                    |                                 |                           |
| sourceUrlReferrer\_\_c            | ProductOrderEngagement          | Referrer URL              |
| sourceDevice\_\_c                 |                                 |                           |
| sourceOperatingSystem\_\_c        |                                 |                           |
| sourceOperatingSystemVersion\_\_c |                                 |                           |
| sourceApplication\_\_c            |                                 |                           |
| sourceApplicationVersion\_\_c     |                                 |                           |
| orderId\_\_c                      | ProductOrderEngagement          | Sales Order Id            |
| orderTotalValue\_\_c              | ProductOrderEngagement          | Net Order Amount          |
| orderCurrency\_\_c                | ProductOrderEngagement          | Currency                  |
| EventDate\_\_c                    |                                 |                           |
| DataSource\_\_c                   |                                 |                           |
| DataSourceObject\_\_c             |                                 |                           |
| InternalOrganization\_\_c         |                                 |                           |
