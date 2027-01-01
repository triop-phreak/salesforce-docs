---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8e506ff29cde142602f0873e30fe5243a036be3aac3c48819b5d64a66e9e77a2
title: Considerations for Address Autocomplete for B2B Stores
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_address_autocomplete.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_address_autocomplete.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b9cd5c72236a4bc909d2b320092c37f2199da4290cbe43f14027c2b6ae1eb570
description: Customers checking out or entering contact information on the My Account page in a B2B store, a D2C store, or a Pay Now site can enter text in address fields and select possible matches from a picklist. When a customer selects a match from the picklist, their address fields are populated automatically. Get familiar with these considerations for using address autocomplete.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Considerations for Address Autocomplete for B2B Stores

Customers checking out or entering contact information on the My Account page in a B2B store, a D2C store, or a Pay Now site can enter text in address fields and select possible matches from a picklist. When a customer selects a match from the picklist, their address fields are populated automatically. Get familiar with these considerations for using address autocomplete.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

- To populate address details, B2B stores use the same [Google Maps Geocoding API](https://developers.google.com/maps/documentation/geocoding/overview) that the Salesforce Maps and Location Service uses. If the Geocoding API can’t map or parse an address component, autocomplete can’t populate the address field.
- Google Maps Geocoding API doesn’t filter results based on the selected country or your store’s supported ship-to countries. See [Configure Language, Ship-To Countries, and Currencies for a D2C Store](https://help.salesforce.com/s/articleView?id=commerce.comm_lang_curr_international_b2c_store.htm&release=264.0.0&type=5 "Specify the language, ship-to countries, and currency settings for a D2C store.").
- Autocomplete populates the Address, City, State or Province, ZIP or Postal Code, and Country or Region fields.
- Autocomplete doesn’t populate apartment numbers, suites, or additional address information.
- When testing in a sandbox org, address field population works slower.

#### See Also

- [Let Users Select State, Countries, and Territories from Picklists](https://help.salesforce.com/s/articleView?id=xcloud.admin_state_country_picklists_overview.htm&type=5&language=en_US)