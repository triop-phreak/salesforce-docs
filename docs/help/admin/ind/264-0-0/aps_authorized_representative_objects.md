---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c72a9ebe88f72977d524218ab7e933f9fe670f18c59423c40b501cd7f048e411
title: Objects Used by Authorized Representative
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/aps_authorized_representative_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.aps_authorized_representative_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7bc81fc6b9ff495fb0ce12a5fc9ee9bde4d025b449a727a3a28b1cc1c555fff1
description: Review the objects that Authorized Representative uses.
products:
  - Public Sector
release: "264"
---
# Objects Used by Authorized Representative

Review the objects that Authorized Representative uses.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

Objects Used by Authorized Representative  
| Object | Purpose |
| --- | --- |
| Authorization Tier Definition | Defines the authorization tiers an agency uses. |
| Benefit Authorization Tier Definition | Links a tier to a specific benefit when that benefit needs its own tier. |
| Authorization Tier Data Use Purpose | Associates a tier with Data Use Purpose and Authorization Form Text records. |
| Info Authorization Request | Stores the authorization request that intake creates. Salesforce expanded the domain on this object. Response Status includes Revoked. |
| Authorization Form Consent | Stores consent given during intake. Related Record includes Application Form. Status includes Revoked. |