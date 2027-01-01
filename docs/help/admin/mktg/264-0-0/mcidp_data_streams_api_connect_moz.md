---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 47574e16786f52f65cfbec15163caf1d0220a6151313db60ecbddc82b455ed24
title: MOZ API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_streams_api_connect_moz.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_connect_moz.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 383fa8210445d0602450c757f2d879badac3e9851529916840a976f374837831
description: MOZ API is a Search Engine Optimization tool, which among other things, provides different competitive views. By using our API, you’re able to select Domains, and retrieve a variety of Measurements related to them.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# MOZ API Connector

MOZ API is a Search Engine Optimization tool, which among other things, provides different competitive views. By using our API, you’re able to select Domains, and retrieve a variety of Measurements related to them.

- **Channel**: SEO / Competitive

## Prerequisites

Client ID and Key – Contact a Moz representative to obtain these credentials.

## Details

The data that is retrieved through the API matches the view that is available under the ‘Links’ tab, which can be found in the Campaigns Dashboard section in Moz Pro’s UI

Information on the provided Measurements can be found [here](https://moz.com/help/guides/moz-api/mozscape/api-reference/url-metrics).

Two Measurements that should be addressed differently are ‘MozRank’ and ‘MozTrust’, of type Rank. These Measurements aren’t easily aggregated, and we recommend mapping them either as Measurements with an Average aggregation type, or as a Dimension. There are 3 AVG type metrics named “Rank #” within the Competitive Data Stream Type designated for that purpose.

## General Setup

After you’ve logged in with your credentials, you can now select the Brand ID for which you’re pulling data.

## Extended Properties

- Data Stream Type – Select your Data Stream Type. Use either Competitive or Web Analytics, depending on your Moz use-case.
- Domains – Select the Domains that you would like to track.

## Known Issues

The data provided from Moz is aggregated by Lifetime, and thus are always be assigned to ‘Today’. There are 2 levels of access – Free and Paid. Each one of them enables to different data-sets (Dimensions and Measurements).