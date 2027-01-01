---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 701163c880e01fba367699e65bbaae5798f189407c8f3cbd6992fec8a311bc69
title: Beacon Best Practices
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_mp_beacon_best_practices.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_mp_beacon_best_practices.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 60751c4db757329110e5057e2e3c352f1d170fbd70bc79634057bf9813a84a10
description: A list of recommendations to help you successfully implement beacons in Marketing Cloud MobilePush.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Beacon Best Practices

A list of recommendations to help you successfully implement beacons in Marketing Cloud MobilePush.

- Place beacon hardware at least 30 feet apart.
- Generally, use the highest possible Transmit Power setting. If you use multiple beacons in the same area, consider lowering the Transmit Power setting to avoid overlapping with other beacons. Refer to information from the beacon manufacturer to set Transmit Power.
    - Low Transmit Power Example: If you set up one beacon in the produce section of a grocery store and another beacon in the deli section, lower the Transmit Power setting. This prevents both the produce message and the deli message from being triggered in both places.
    - High Transmit Power Example: If you set up beacons at two ends of a large stadium and in the stadium parking lot, it is likely that they will be far enough apart to use a higher Transmit Power setting.
- We recommend that you limit your messages to one message per hour. Set message limits when you create a beacon message.

#### See Also

- [Prerequisites to Using Beacons with MobilePush](https://help.salesforce.com/s/articleView?id=mktg.mc_mp_beacon_prerequisites.htm&release=264.0.0&type=5 "Complete these steps before you can use beacons in MobilePush.")
- [MobilePush Beacon Scenarios](https://help.salesforce.com/s/articleView?id=mktg.mc_mp_beacon_behavior.htm&release=264.0.0&type=5 "Learn more about what happens in different situations when you use beacons with MobilePush.")