---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dcaf5aba7ea15424c4bf2909c88942e8837759f410f89834d843f06f1334b666
title: SOAP API login() with a Broad IP Range Requires a Security Token (Release Update)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_api_soap_login_broad_ip_range_264.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_api_soap_login_broad_ip_range_264.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b0702d45611eef5e2aef819f9ea021559c35374fb9c7d5500741d04a91ab3f2d
description: To meet new security requirements, include the user's security token in each SOAP login() call. Salesforce requires the token when a broad login IP range is configured for an org or for the user’s profile. For a long-term fix, migrate your integrations to external client apps that use OAuth 2.0.
products:
  - Cross Cloud
release: "264"
---
# SOAP API login() with a Broad IP Range Requires a Security Token (Release Update)

To meet new security requirements, include the user's security token in each SOAP login() call. Salesforce requires the token when a broad login IP range is configured for an org or for the user’s profile. For a long-term fix, migrate your integrations to external client apps that use OAuth 2.0.

**Where:** This change applies to Lightning Experience and Salesforce Classic in all API enabled editions.

**When:** This update is enforced on December 15, 2026.

**How:** Test the release update, and review login history for every integration and integration user that uses SOAP login(). Either migrate to an external client app with OAuth or apply a temporary workaround like reducing the number of IP addresses in the range.