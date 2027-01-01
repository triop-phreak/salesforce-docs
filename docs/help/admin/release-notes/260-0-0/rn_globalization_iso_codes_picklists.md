---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 29bfed477fdab26de53a7d285a193e14e7309fb84e2e309a2dee740f13870f0a
title: Use Updated State Codes for Picklists
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_globalization_iso_codes_picklists.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_globalization_iso_codes_picklists.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c194dd509d076564696bf4fe86d72c7a2f76fcfdb8a2addde723e3e2f9fa07e5
description: When you use standard country/territory address picklists, some country and territory states/provinces have special considerations for their state codes. You can now access the updated state codes for Canada and Japan in Salesforce orgs where standard country/territory picklists were configured in Spring ’26 and later, helping you maintain data quality.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Use Updated State Codes for Picklists

When you use standard country/territory address picklists, some country and territory states/provinces have special considerations for their state codes. You can now access the updated state codes for Canada and Japan in Salesforce orgs where standard country/territory picklists were configured in Spring ’26 and later, helping you maintain data quality.

**Where:** This change applies to Lightning Experience and Salesforce Classic in all editions.

**Why:** For Canada, the state/province name Yukon Territories (YT) is available in orgs where standard country/territory picklists were configured in Winter ’26 and earlier. The state/province name Yukon (YT) is available in orgs where standard country/territory picklists were configured in Spring ’26 and later.

For Japan, the state codes for 02 (Aomori), 05 (Akita), and 23 (Aichi) and their state/province names have changed.

- 02 is the state code for the state/province Aomori for orgs where standard country/territory picklists were configured in Spring ’26 and later. For orgs where standard country/territory picklists were configured in Winter ’26 and earlier, the state code is 23.
- 05 is the state code for the state/province Akita for orgs where standard country/territory picklists were configured in Spring ’26 and later. For orgs where standard country/territory picklists were configured in Winter ’26 and earlier, the state code is 02.
- 23 is the state code for the state/province Aichi for orgs where standard country/territory picklists were configured in Spring ’26 and later. For orgs where standard country/territory picklists were configured in Winter ’26 and earlier, the state code is 05.

#### See Also

- [_Salesforce Help_: Standard Countries and Territories for Address Picklists](https://help.salesforce.com/s/articleView?id=xcloud.admin_state_country_picklists_standard_countries.htm&language=en_US)