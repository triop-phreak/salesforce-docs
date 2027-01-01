---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3005513bf4ba895a638826688607fd68eb1146000875dfb0fb6b3e6652c7041e
title: State and Country Picklists for EDA
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/eda_eda_state_and_country_picklists.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.eda_eda_state_and_country_picklists.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6cbb4021965448bbb4174140e0673bec00dd606c3b672aca440bbc1d86505e47
description: Understand how EDA uses State and Country Picklists.
products:
  - Education
release: "264"
---
# State and Country Picklists for EDA

Understand how EDA uses State and Country Picklists.

- **[State and Country Picklists for EDA](https://help.salesforce.com/s/articleView?id=sfdo.eda_eda_state_and_country_picklists.htm&release=264.0.0&type=5)**  
    State and Country Picklists let users select states and countries from predefined, standardized lists, instead of entering state and country data into text fields. State and Country Picklists help protect data integrity by preventing typos, alternate spellings, and junk data.

## State and Country Picklists for EDA

State and Country Picklists let users select states and countries from predefined, standardized lists, instead of entering state and country data into text fields. State and Country Picklists help protect data integrity by preventing typos, alternate spellings, and junk data.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/images/icon_note.png)

Note See [Let Users Select State and Country from Picklists](https://help.salesforce.com/articleview?id=admin_state_country_picklists_overview.htm&type=5) to learn how to set up and configure this feature.

EDA supports State and Country Picklists with these limitations:

- **Must use predefined State and Country abbreviations on Address records**. On Address records, use the same abbreviations for State and Country as defined in the State and Country Picklists configuration. EDA will write the full name of the State and Country on related Accounts and Contacts. For example, if you use both US and CA on the Address record you get United States and California on the Account and Contact records. If you use alternate spellings (such as USA), EDA will display an error.