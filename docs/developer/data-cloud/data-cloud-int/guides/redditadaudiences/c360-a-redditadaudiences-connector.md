---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 07743ff8b07f9e8f8e2a2fb5a27015246f31327be077a6baa991021460f8b331
title: Reddit Ads Activation Connector
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/redditadaudiences/c360-a-redditadaudiences-connector.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-redditadaudiences-connector.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3c000c59abf6b0f6fd6e3bfdfc9320f8c75ba4e48c3b847562fad9030bcb56ab
products:
  - Data 360
---
# ![Reddit Ads](https://developer.salesforce.com/media/data-cloud-int/icons/RedditAdsMI.svg '{"class": "image-icon-lg", "title": "Reddit Ads Activation Connector"}') Reddit Ads Activation Connector

Create activation targets and activate your Data 360 segments to Reddit Ads Manager for targeted advertising.

- Available with add-on license: Ad Audiences

## Data Type(s)

- Structured

## Data Direction

The direction of available connection methods.

### Data Out

Create a connection for activating data to external platforms.

Supported connection method(s):

- Incremental
- Direct API

After you set up the connection and activate your segment, the [Reddit Ads API](https://ads-api.reddit.com/docs/v3/guides/programs/targeting/manage-customer-lists) activates new and updated user records incrementally. This connection also supports a full refresh option to reload all information.

## Connector Setup

Instructions for adding and configuring your connector.

1. [Set Up a Connection to Reddit Ads Manager](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-redditadaudiences-setup.html)

## Restrictions and Requirements

**Minimum Audience Size**: Reddit requires a minimum of 1,000 total matched users in an audience before you can use the audience for ad targeting. See [Manage Customer Lists](https://ads-api.reddit.com/docs/v3/guides/programs/targeting/manage-customer-lists).

## Attribute Keys and Encryption

Here are the attributes that you can activate to Reddit Ads Manager, along with related details.

| Attribute Display Name | Description                                     | Suggested DMO Mapping            | Data Type | Data Ingestion Format        | Encryption State for Activation | Optional or Required |
| ----------------------- | ------------------------------------------------ | --------------------------------- | --------- | ----------------------------- | -------------------------------- | -------------------- |
| EMAIL_SHA256            | Email address of the user                        | ContactPointEmail > EmailAddress | String    | Standard Email                | Encrypted with SHA256            | Required             |
| IDFA                    | Targetable Mobile Advertising ID (iOS)           | Device > AdvertiserId            | String    | Standard format with hyphens  | Encrypted with SHA256            | Optional             |
| AAID                    | Targetable Mobile Advertising ID (Android)       | Device > AdvertiserId            | String    | Standard format with hyphens  | Encrypted with SHA256            | Optional             |

- The Data Ingestion Format specifies the required format for ingesting the attribute into Data 360.
- The Encryption State for Activation shows the state and type of encryption applied to each attribute in Data 360.
