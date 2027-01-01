---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e66d515966ecc7ec522b364595cb56e9f839bf016c2c0f4eba6aeee34b685255
title: Configure Collect Tracking Code for Personalization Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_ctc_configure_collect_code_for_predictive_content.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_ctc_configure_collect_code_for_predictive_content.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 385171a25a102d36bec61d7cf9545930ede2845453fcd5a11bf8efdfff09cdf9
description: Set up Marketing Cloud Engagement to work with Collect Tracking Code and Personalization Builder.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Configure Collect Tracking Code for Personalization Builder

Set up Marketing Cloud Engagement to work with Collect Tracking Code and Personalization Builder.

1. In Personalization Builder, select **Web Recommendations** or **Email Recommendations**.
2. Hover over Admin and select **Implementation** from the dropdown.
3. Select a catalog sync method.
    
    - Streaming Updates
    - Batch Upload
    
    For streaming updates, provide a domain name and select the catalog type.
    
    For batch uploads, provide the information required to manually update the catalog.
4. Select the attributes to track.
5. Copy and paste codes for all attributes to track.

#### See Also

- [Set User Information and Attributes in Collect Tracking Code](https://help.salesforce.com/s/articleView?id=mktg.mc_ctc_set_user_info.htm&release=264.0.0&type=5 "To maintain user details and subscriber information in a contact profile, use the Collect Tracking Code feature in Marketing Cloud Engagement.")
- [Streaming Catalog Updates Through Collect Tracking Code](https://help.salesforce.com/s/articleView?id=mktg.mc_ctc_streaming_updates.htm&release=264.0.0&type=5 "To configure server-side streaming updates for items in your catalog, use the API key or catalog import option. Streaming updates replaces the standard file upload process.")