---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2740e16aa44f7f2604e64f0552f4feebd5254af8e0bea798921915ebb1117ec5
title: Prerequisites for Implementing Asset Tokens
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/remoteaccess_asset_token_prerequisites.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.remoteaccess_asset_token_prerequisites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8750db3448742b8ff02e468a7568c14933c9965352d6cb4097a768aba9802ddb
description: Complete the required and recommended prerequisites for asset tokens.
products:
  - Salesforce Platform
release: "264"
---
# Prerequisites for Implementing Asset Tokens

Complete the required and recommended prerequisites for asset tokens.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (<a href="https://help.salesforce.com/s/articleView?id=xcloud.overview_edition_lex_only.htm&amp;type=5&amp;language=en_US" target="_blank">not available in all orgs</a>) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions</td></tr></tbody></table>

- You must have created a self-signed certificate, signed with the SHA-256 signature algorithm. Asset tokens are signed with this algorithm using a private key that is specific to, and protected by your Salesforce org. The private key can be verified using the corresponding public key in the asset token. For more information, see Generate a Self-Signed Certificate.
- While not required, it’s highly recommended that you enable Customer 360 Identity, so that your customers can register asset tokens. See [Customer 360 Identity](https://help.salesforce.com/articleView?id=identity_about_customers_partners.htm&language=en_US).
- If you need a refresher on the JSON Web Token (JWT) format, we recommend reviewing the [RFC 7519](https://tools.ietf.org/html/rfc7519) specification. It’s essential to understand how claims work in a JWT, how JWTs are encoded as a JSON object, and how the object is protected using a JWS structure.