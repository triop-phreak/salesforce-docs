---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0743d3be0237294d73c0d2b8c3e4e59b2c2b79fa1596553194af0f370df2a9f8
title: Change the API Keys for Google Map
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_change_the_api_keys_for_google_map.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_change_the_api_keys_for_google_map.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e89e36301f8f83776b180efaf7c3535ac220e28c2052c6e84fb82da09935e0d6
description: You'll probably need to change the API key for the Google Map object on this component. You do this in the Integration Procedure.
products:
  - Insurance
release: "264"
---
# Change the API Keys for Google Map

You'll probably need to change the API key for the Google Map object on this component. You do this in the Integration Procedure.

1. On the **SetAPIKeys** step of the Integration Procedure and change the value to your API key for `googleMapsAPIKey`.
2. Verify that the **SetResponseValues** step still follows the JSON structure shown above.
    1. Click **Edit as JSON** to see the full JSON response.
    2. Verify that the structure remains correct.