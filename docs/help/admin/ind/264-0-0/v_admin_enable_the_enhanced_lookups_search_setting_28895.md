---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1ab7af018903d4353d447655be5a6fdf4a3df998a6aac6a57c10e0e731611f46
title: Enable the Enhanced Lookups Search Setting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_enable_the_enhanced_lookups_search_setting_28895.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_enable_the_enhanced_lookups_search_setting_28895.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 56505ad6dcee573c9672696bb12576e8cca3faa32ca11d6444965572e162ebeb
description: Enhanced Lookups is a search setting that provides an updated lookup dialog interface that gives users the ability to filter, sort, and page through results as well as customize columns. It also returns more comprehensive search results from Lookup pages.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Enable the Enhanced Lookups Search Setting

Enhanced Lookups is a search setting that provides an updated lookup dialog interface that gives users the ability to filter, sort, and page through results as well as customize columns. It also returns more comprehensive search results from Lookup pages.

Without Enhanced Lookups, search results for "pr" only return results for a contact with "pr" in the last name:

![Search results are Pratt, Jasmin and Pruitt, Phelan.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/enhanced_lookup_diabled.png)

With Enhanced Lookups enabled, the same search returns results with "pr" anywhere in the name of a contact or account:

![Search results include Amazonia Film Project, Commercial Press, and many more.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/enhancd_lookup_enabled.png)

To enable Enhanced Lookups:

1. From Setup, click **Customize**, and then click **Search**, then click **Search Settings**.
2. Click **Enhanced Lookups**.
3. Click **Save**.
    
    ![Enhanced Lookups is checked.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/enhanced_lookup_on.png)