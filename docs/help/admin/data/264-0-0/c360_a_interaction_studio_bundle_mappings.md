---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b60e902fbd7da2a02f7f7a81602439991b6a9bfe864d09c91aabfdc34e091e90
title: Marketing Cloud Personalization Bundle Mappings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_interaction_studio_bundle_mappings.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_interaction_studio_bundle_mappings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 10c7f7062a6893f3014d2867933767714f6f49bf30f6628e4b535ff00230ae05
description: When creating a data stream in Data Cloud using a Marketing Cloud Personalization (formerly Interaction Studio) starter bundle, the system creates standard mappings for you.
products:
  - Data 360
release: "264"
---
# Marketing Cloud Personalization Bundle Mappings

When creating a data stream in Data Cloud using a Marketing Cloud Personalization (formerly Interaction Studio) starter bundle, the system creates standard mappings for you.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions </strong> supported by Data Cloud. See<a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;type=5&amp;language=en_US" target="_blank"> Data Cloud edition availability</a>.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Products: </p><a name="c360_a_interaction_studio_bundle_mappings__ul_ubq_k43_xdc"><!-- --></a>
            <ul id="c360_a_interaction_studio_bundle_mappings__ul_ubq_k43_xdc">
              <li><span>Data 360</span></li>
              <li>Marketing Cloud Personalization</li>
            </ul>
          </td>

        </tr>
      </tbody>
    </table>

Event and attribute mappings that aren’t included in the starter data bundle data streams must be defined manually after bundle creation:

- Shopping cart and order line item events
- Custom events
- Custom user attributes

Attributes for standard and custom events are fixed. Event data ingested from Marketing Cloud Personalization into Data 360 is limited to the standard attributes for both standard events and custom events. If you add, delete, or rename attributes in Marketing Cloud Personalization after creating and deploying a Marketing Cloud Personalization data stream, these changes won't be reflected in your data stream.

When ingesting data from Marketing Cloud Personalization, Data 360 creates data lake objects (DLOs) for each starter bundle along with schemas and mappings to Data Model Objects (DMOs). Use these tables to identify how the data is ingested from the DLO and how it’s mapped to the DMO within Data 360.

Data for users and four engagement events is ingested. Each is mapped to a separate data stream, and each populates a separate DLO. Events are immutable and appended. Shopping cart and order events both have an event CSV and a line items CSV, which creates two data streams for each event. A total of seven data streams are created, one for users and six for engagement events.

 
| Data Lake Objects (DLOs) | Customer 360 Data Model Objects |
| --- | --- |
| Base Events | WebsiteEngagement |
| Cart | ShoppingCartEngagement |
| Cart Events |   |
| CartItem | ShoppingCartProductEngagement |
| Cart Events Items | ShoppingCartEngagement |
| Catalog | ProductBrowseEngagement |
| Catalog Events | ProductBrowseEngagement |
| Consent | PrivacyConsentLog |
| Users | Individual, EmailContactPoint, PartyIdentification |
| Order | ProductOrderEngagement |
| Order Events | ProductOrderEngagement |
| OrderItems | SalesOrderProductEngagement |
| Order Line Items |   |

## Users DLO Mapping

  
| Field API Name | Customer 360 Data Model Objects | Object Field |
| --- | --- | --- |
| profileId\_\_c | Individual | Id |
| profileId\_\_c | ContactPointEmail | Contact Point Email Id |
| profileId\_\_c | ContactPointEmail | Party |
| emailAddress\_\_c | ContactPointEmail | EmailAddress |
| profileId\_\_c | PartyIdentification | Party Identification Id |
| sfmcContactKey\_\_c | PartyIdentification | IdentificationNumber |
| sfmcPartyIdentificationName\_\_c | PartyIdentification | IdentificationName |
| sfmcPartyIdentificationType\_\_c | PartyIdentification | IdentificationType |
| anonymous\_\_c |   |   |
| customerId\_\_c |   |   |
| extUserId\_\_c |   |   |
| sfUserId\_\_c |   |   |
| DataSource\_\_c |   |   |
| DataSourceObject\_\_c |   |   |
| InternalOrganization\_\_c |   |   |

## Catalog Events DLO Mapping

Catalog events record when a user looks at an item.

  
| Field API Name | Customer 360 Data Model Objects | Object Field |
| --- | --- | --- |
| id\_\_c | ProductBrowseEngagement | Id |
| eventTime\_\_c | ProductBrowseEngagement | Created Date |
| eventTime\_\_c | ProductBrowseEngagement | Engagement Date Time |
| profileId\_\_c | ProductBrowseEngagement | Individual |
| emailAddress\_\_c |   |   |
| sfmcContactKey\_\_c |   |   |
| customerId\_\_c |   |   |
| action\_\_c | ProductBrowseEngagement | Engagement Channel Action |
| itemAction\_\_c |   |   |
| flagPageView\_\_c |   |   |
| sourceChannel\_\_c | ProductBrowseEngagement | Engagement Channel Type |
| sourceLocale\_\_c | ProductBrowseEngagement | Device Locale |
| sourcePageType\_\_c |   |   |
| sourceUrl\_\_c | ProductBrowseEngagement | Product View URL |
| sourceUrlReferrer\_\_c | ProductBrowseEngagement | Referrer URL |
| sourceDevice\_\_c |   |   |
| sourceOperatingSystem\_\_c |   |   |
| sourceOperatingSystemVersion\_\_c |   |   |
| sourceApplication\_\_c |   |   |
| sourceApplicationVersion\_\_c |   |   |
| catalogItemType\_\_c | ProductBrowseEngagement | Product |
| catalogItemId\_\_c |   |   |
| EventDate\_\_c |   |   |
| DataSource\_\_c |   |   |
| DataSourceObject\_\_c |   |   |
| InternalOrganization\_\_c |   |   |

## Order Events DLO Mapping

Order events record when a user completes a transaction.

  
| Field API Name | Customer 360 Data Model Objects | Object Field |
| --- | --- | --- |
| id\_\_c | ProductOrderEngagement | Id |
| eventTime\_\_c | ProductOrderEngagement | Created Date |
| eventTime\_\_c | ProductOrderEngagement | Engagement Date Time |
| profileId\_\_c | ProductOrderEngagement | Individual |
| emailAddress\_\_c |   |   |
| sfmcContactKey\_\_c |   |   |
| customerId\_\_c |   |   |
| action\_\_c | ProductOrderEngagement | Engagement Channel Action |
| itemAction\_\_c |   |   |
| flagPageView\_\_c |   |   |
| sourceChannel\_\_c | ProductOrderEngagement | Engagement Channel Type |
| sourceLocale\_\_c | ProductOrderEngagement | Device Locale |
| sourcePageType\_\_c |   |   |
| sourceUrl\_\_c |   |   |
| sourceUrlReferrer\_\_c | ProductOrderEngagement | Referrer URL |
| sourceDevice\_\_c |   |   |
| sourceOperatingSystem\_\_c |   |   |
| sourceOperatingSystemVersion\_\_c |   |   |
| sourceApplication\_\_c |   |   |
| sourceApplicationVersion\_\_c |   |   |
| orderId\_\_c | ProductOrderEngagement | Sales Order Id |
| orderTotalValue\_\_c | ProductOrderEngagement | Net Order Amount |
| orderCurrency\_\_c | ProductOrderEngagement | Currency |
| EventDate\_\_c |   |   |
| DataSource\_\_c |   |   |
| DataSourceObject\_\_c |   |   |
| InternalOrganization\_\_c |   |   |