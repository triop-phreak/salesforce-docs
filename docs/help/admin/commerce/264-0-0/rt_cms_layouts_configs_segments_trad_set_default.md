---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8f36bb788852816ea30dc677c40cd833e3d17ddef464d56c7d483e614b36b323
title: Set a Default App Config using the Traditional Method for App Config Segment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_layouts_configs_segments_trad_set_default.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_configs_segments_trad_set_default.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6a17acac25f285e38b548cfded1475b274b1f30b7027e919927b62b261edd9ad
description: Designate one Retails Cloud app config as the default for live store use by enabling specific iOS modules.
products:
  - Commerce
release: "264"
---
# Set a Default App Config using the Traditional Method for App Config Segment

Designate one Retails Cloud app config as the default for live store use by enabling specific iOS modules.

Only one app config can be designated as the default, meaning it will be the only active configuration for live store use.

1. To edit an App Config, hover over it and then click **Edit**.
2. Go to **Modules** **Platforms**.
3. Under Product, select **Stores**.
4. Enable the following toggles:
    1. **IOS\_TABLET**
    2. **IOS\_TABLET\_STORE\_ASSOCIATE**
    3. **IOS\_STORE**
    4. **IOS\_KIOSK**
    5. **IOS\_FITTING\_ROOM**
5. Click **SAVE**. If saved successfully, blue icons will display under the default app config.