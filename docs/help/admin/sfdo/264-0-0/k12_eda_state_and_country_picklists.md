---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 038bc324f3af811910fa6b167bc0fa90ce5528c9203eedd9c60a0f24a5955fbe
title: State and Country Picklists for EDA
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/k12_eda_state_and_country_picklists.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.k12_eda_state_and_country_picklists.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 319cf1bb028a41e18c027ae24eabcbd8a5f3d3f53bbe0883fe0a3e36393b5fac
description: Understand how EDA uses State and Country Picklists.
products:
  - Education
release: "264"
---
# State and Country Picklists for EDA

Understand how EDA uses State and Country Picklists.

- **[State and Country Picklists for EDA](https://help.salesforce.com/s/articleView?id=sfdo.k12_eda_state_and_country_picklists.htm&release=264.0.0&type=5)**  
    State and Country Picklists let users select states and countries from predefined, standardized lists, instead of entering state and country data into text fields. State and Country Picklists help protect data integrity by preventing typos, alternate spellings, and junk data.

## State and Country Picklists for EDA

State and Country Picklists let users select states and countries from predefined, standardized lists, instead of entering state and country data into text fields. State and Country Picklists help protect data integrity by preventing typos, alternate spellings, and junk data.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-k12_architecture_kit-264-0-0-production-enus/c0061919-e267-4a69-9872-0928111e94a7/images/icon_note.png)

Note See [Let Users Select State and Country from Picklists](https://help.salesforce.com/articleview?id=admin_state_country_picklists_overview.htm&type=5) to learn how to set up and configure this feature.

EDA supports State and Country Picklists with these limitations:

- **Must use predefined State and Country abbreviations on Address records**. On Address records, use the same abbreviations for State and Country as defined in the State and Country Picklists configuration. EDA will write the full name of the State and Country on related Accounts and Contacts. For example, if you use both US and CA on the Address record you get United States and California on the Account and Contact records. If you use alternate spellings (such as USA), EDA will display an error.