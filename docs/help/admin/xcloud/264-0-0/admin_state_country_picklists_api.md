---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 609b5f4c2c465342c75e07e48fa7bf2606b78e3049e65a1ca810a0b0387f377c
title: State and Country/Territory Picklists and Metadata API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_state_country_picklists_api.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_state_country_picklists_api.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aca2bf4eaae67ff31173e18ca1b6f5a7e33580afc9a99ecf6f416339e7f9e5d1
description: If you’re editing many state and country/territory picklist integration values, using Metadata API is more efficient than editing values in Setup. You can also use Metadata API to create new states, countries, and territories.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# State and Country/Territory Picklists and Metadata API

If you’re editing many state and country/territory picklist integration values, using Metadata API is more efficient than editing values in Setup. You can also use Metadata API to create new states, countries, and territories.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions except Database.com</td></tr></tbody></table>

You can't delete states countries, or territories.

To edit the existing states and countries in a picklist, configure your state and country/territory picklists in your sandbox org. Then, use Metadata API to retrieve the sandbox configurations, and deploy them to your production org.

Search for "AddressSettings" in the [_Metadata API Developer Guide_](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/) for information about working with state and country/territory picklists in Metadata API.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note AddressSettings data can change periodically, which causes discrepancies in state or country labels when deploying AddressSettings data retrieved from another org. To resolve this issue, edit the retrieved metadata to match the destination org before deployment.

#### See Also

- [Integration Values for State and Country/Territory Picklists](https://help.salesforce.com/s/articleView?id=xcloud.admin_state_country_picklists_integ_values.htm&release=264.0.0&type=5 "An integration value is a customizable text value that’s linked to a state or country/territory code. Integration values for states, countries, and territories default to the full ISO-standard state, country, and territory names. The way integration values function is similar to the way API names of custom fields and objects function. Configure integration values so integrations that you set up before enabling state and country/territory picklists continue to work.")
- [Edit State, Country, and Territory Details](https://help.salesforce.com/s/articleView?id=xcloud.admin_state_country_picklists_edit_details.htm&release=264.0.0&type=5 "To customize the states, countries, and territories in your picklists, edit their details.")