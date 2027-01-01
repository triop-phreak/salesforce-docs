---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 1d82c89c208c6b097f0e834c441414df6a8962f0e39abe296ec736fed6167b2d
title: ConnectApi.SocialAccount
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_social_account.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_social_account.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: d189f39f65cfbe3619a2787b1db7a4d58cc6b1c4350de23d0f4fc5ff1b5bf381
description: A social account on a social network.
---
# ConnectApi.SocialAccount

A social account on a social network.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| externalSocial​AccountId | String | ID of the external social account, if available. | 38.0 |
| handle | String | Social handle, screen name, or alias that identifies this account. | 36.0 |
| name | String | Name of the account as defined by the account's owner. | 36.0 |
| profileUrl | String | URL to the account's profile. | 36.0 |
| socialPersonaId | String | ID of the social persona account, if the external social account ID isn’t available. | 39.0 |

#### See Also

- [ConnectApi.SocialPostCapability](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_social_post_capability.htm "If a feed element has this capability, it can interact with a social post on a social network.")