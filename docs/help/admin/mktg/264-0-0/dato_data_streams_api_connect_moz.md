---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c53a0990258089f14faa91b1848f394b7b27906bfc6c80dfd6c3720cf01aabd7
title: MOZ API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_streams_api_connect_moz.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_moz.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f7d626a608a90117190d87fbe58e1f28121c1b314950cc08be01076762f53193
description: MOZ API is a Search Engine Optimization tool, which among other things, provides different competitive views. By using our API, you’re able to select Domains, and retrieve a variety of Measurements related to them.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# MOZ API Connector

MOZ API is a Search Engine Optimization tool, which among other things, provides different competitive views. By using our API, you’re able to select Domains, and retrieve a variety of Measurements related to them.

- Channel: SEO / Competitive

## Prerequisites

Client ID and Key – Contact a Moz representative to obtain these credentials.

## Details

The data that is retrieved through the API matches the view that is available under the ‘Links’ tab, which can be found in the Campaigns Dashboard section in Moz Pro’s UI

Information on the provided Measurements can be found [here](https://moz.com/help/links-api/making-calls/url-metrics).

Two Measurements that should be addressed differently are ‘MozRank’ and ‘MozTrust’, of type Rank. These Measurements aren’t easily aggregated, and we recommend mapping them either as Measurements with an Average aggregation type, or as a Dimension. There are 3 AVG type metrics named “Rank #” within the Competitive Data Stream Type designated for that purpose.

## General Setup

After you’ve logged in with your credentials, you can now select the Brand ID for which you’re pulling data.

## Extended Properties

- Data Stream Type – Select your Data Stream Type. Use either Competitive or Web Analytics, depending on your Moz use-case.
- Domains – Select the Domains that you would like to track.

## Known Issues

The data provided from Moz is aggregated by Lifetime, and thus are always be assigned to ‘Today’. There are 2 levels of access – Free and Paid. Each one of them enables to different data-sets (Dimensions and Measurements).