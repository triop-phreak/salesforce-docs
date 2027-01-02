---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: adaa645926fa4483fa5e326015b47d7dad8b565421526a17fdc35e520d430226
title: X Ads Activation Connector
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/xadsadaudiences/c360-a-xadsadaudiences-connector.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-xadsadaudiences-connector.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 787e11c16560e2f68ff8469d6982d595dc38b16a26c5a9ab1d36fd83f77c86e2
products:
  - Data 360
---
# ![X Ads](https://developer.salesforce.com/media/data-cloud-int/icons/X.svg '{"class": "image-icon-lg", "title": "X Ads Activation Connector"}') X Ads Activation Connector

Create activation targets and activate your Data 360 segments to X Ads for targeted advertising.

- Available with add-on license: Ad Audiences

## Data Type(s)

- Structured

## Data Direction

The direction of available connection methods.

### Data Out

Create a connection for activating data to external platforms.

Supported connection methods:

- Incremental
- Direct API

After the initial setup and segment activation, [X Ads API](https://docs.x.com/x-ads-api/introduction) activates new and updated user records incrementally. This connection also supports a full refresh option to reload all information.

## Restrictions and Requirements

- **Minimum Audience Size**: X requires an audience segment to match at least 100 users who were active on X in the past 90 days before you can target it. See [Audiences](https://docs.x.com/x-ads-api/audiences).
- **Audience Time to Live (TTL)**: X implements a 13-month TTL. If the records in your audience segment aren’t updated every 13 months, the system deletes them automatically. See [Audiences API Reference](https://docs.x.com/x-ads-api/audiences/reference).

  **Note**: To prevent audience expiration, use the **Full Refresh** option before the TTL expires. You can also refresh at more frequent intervals to keep your records current.

## Attribute Keys and Encryption

Here are the attributes that you can activate to X Ads, along with related details.

| **Attribute Display Name** | **Description** | **Suggested DMO Mapping** | **Data Type** | **Encryption State for Activation** | **Optional or Required** |
| --- | --- | --- | --- | --- | --- |
| Email | Email address of the user | ContactPointEmail > EmailAddress | String | Encrypted with SHA256 | Required |
| Phone | Phone number of the user | ContactPointPhone > FormattedE164PhoneNumber | String | Encrypted with SHA256 | Optional |
| DeviceId | Targetable Mobile advertising ID (IDFA and AAID) | Device > AdvertiserId | String | Encrypted with SHA256 | Optional |

- The Encryption State for Activation shows the state and type of encryption Data 360 applies to each attribute.
