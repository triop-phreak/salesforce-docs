---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 930f7ef2654b6fb160f0d4dd9c42052de4e49e8f6a40c34052ac5843d6b0f292
title: Search for Locations and Addresses by Name
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_aps_location_address_picker.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_aps_location_address_picker.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 723fbb9e574b4382c58c2bf0e3f0d928ba842516eff0c47260bce5e6e2758a50
description: Select location and address records naturally instead of looking through auto-generated IDs. The new Location Address Picker component provides a user-friendly way to find addresses within your flows and Omniscripts, displaying a map when a location and address are selected.
products:
  - Cross Cloud
release: "264"
---
# Search for Locations and Addresses by Name

Select location and address records naturally instead of looking through auto-generated IDs. The new Location Address Picker component provides a user-friendly way to find addresses within your flows and Omniscripts, displaying a map when a location and address are selected.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions where Agentforce Public Sector is enabled.

**How:** Add the Location Address Picker component to your screen flow, or add the `runtime_gov_aps__locationAddressPickerOmni` custom Lightning web component (LWC) to an Omniscript. The component outputs the Location ID, Address ID, and formatted display string.

#### See Also

- [_Salesforce Help_: Location and Address Search (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=ind.aps_location_address_search.htm&language=en_US)