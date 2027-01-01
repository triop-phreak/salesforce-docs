---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9f59187956e5857685cf7d851f16377e6209324246ce19b0f292c57aa7aa9405
title: Change the API Keys for Google Map
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_change_the_api_keys_for_google_map_2.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_change_the_api_keys_for_google_map_2.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9f3226b6a0354eed82f45b6e2f27bac10f30ce63da6aa9fedcb76b737434023b
description: You'll probably need to change the API key for the Google Map and weather objects on this component. You do this in the Integration Procedure.
products:
  - Insurance
release: "264"
---
# Change the API Keys for Google Map

You'll probably need to change the API key for the Google Map and weather objects on this component. You do this in the Integration Procedure.

1. On the **SetAPIKeys** step of the Integration Procedure and change the value to the API keys for `googleMapsAPIKey` and `weatherAPIKey`.
2. Verify that the **SetResponseValues** step still follows the JSON structure shown above.
    1. Click **Edit as JSON** to see the full JSON response.
    2. Verify that the structure remains correct.