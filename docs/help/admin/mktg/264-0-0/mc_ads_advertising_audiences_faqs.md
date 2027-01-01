---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b74f5e5802404727973cc2e93979b93ad5fbb6400eeed26e80c66e0920e13d96
title: Marketing Cloud Advertising FAQs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_ads_advertising_audiences_faqs.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_ads_advertising_audiences_faqs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b67ad0ddc81352b5e21bc2288c9f9fed7237d4ccf16235bd9c15edeb03fa9323
description: Find answers to frequently asked questions about Marketing Cloud Advertising features.
products:
  - Marketing
  - Marketing Cloud Advertising
release: "264"
---
# Marketing Cloud Advertising FAQs

Find answers to frequently asked questions about Marketing Cloud Advertising features.

## Does Marketing Cloud Advertising Support Field-Level Encryption?

No. Marketing Cloud Advertising can work with [field-level encryption](https://help.salesforce.com/articleView?id=mc_overview_field_level_encryption.htm&type=5&language=en_US) for text and email data types for Advertising Audiences only, but the encryption functionality isn’t supported. Field-level encryption isn’t supported for Journey Builder Audiences or Journey Builder Campaigns.

## Are Email Addresses Shared with Facebook or Other Networks?

No. Before an email address is submitted to any network via API, it’s securely hashed using SHA256 in Marketing Cloud Engagement.

## Are There Limits on the Number of Audiences Created?

Yes. Your Salesforce agreement specifies the number of active audiences you can have at any point in time. When you reach that limit, delete an existing audience or contact your account representative to purchase more audiences.

## Are There Limits on the Size of Audiences?

No. There are no firm limitations on audience size when creating an audience. However, due to extended processing times and the negative impact on performance, avoid refreshing audiences of more than 20 million contacts. Contact Support if you must refresh an audience of over 20 million contacts. Alternately, a contact segment of over 20 million can be created each time you want to update it.

## How Often Can Audiences Be Refreshed?

Audiences can be refreshed daily or weekly, up to 99 weeks.

## How Long Before My Audiences Are Available on the Destination Network?

Processing times vary by network. Facebook audiences are often available to target within minutes, but can take a few hours to fully populate. Other destination networks can take multiple days depending on their direction. The match rates depicted in Marketing Cloud Advertising can vary for a minimum of 48 hours before reporting an error status.

## How Many Ad Accounts Can I Associate with an Audience?

Only one ad account is allowed per audience.

## How Do I Sort Audience Names in the Overview Tab Using Non-ASCII Characters?

Advertising Audiences uses the Unicode character set (UTF-8), which respects the Unicode order when sorting.

## Why Is the Match Rate Over 100%?

The destination network can take several hours to process a large audience sent from Marketing Cloud Engagement. The destination network usually processes audience additions first, then audience deletions. This process can result in the returned audience count greater than the size of the original data source. When deletions are processed, the match count is more representative of the data source.

This issue is most often observed in audiences where the data source is volatile or where large numbers of removals occur between refreshes. In these cases, the match rate is rarely accurate due to the processing time required on the destination network.

## Does Marketing Cloud Advertising Send Audiences to Instagram?

Instagram is part of Facebook, and ads are created and managed through the Facebook advertising account. The audiences sent to Facebook can be picked up and used as targeting in an Instagram campaign.

## Why Do I Need to Reauthorize an Advertising Account in Marketing Cloud Advertising?

Reauthorization is necessary for several reasons.

- The authorized account user changed their password.
- The authorized user’s ad account is revoked.
- Tokens expired.