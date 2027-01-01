---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1c4ce229fc1bb226e89ad1f35daf12689b2b84577c368478c65c205a0130a70c
title: Beacon Terminology
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_mp_beacon_terminology.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_mp_beacon_terminology.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d2887aabe27c42ffdf888be3c2738691ff857ee4caed9995002a694d9fefcc70
description: Definitions of common beacon terms used in MobilePush in Marketing Cloud Engagement.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Beacon Terminology

Definitions of common beacon terms used in MobilePush in Marketing Cloud Engagement.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Universally Unique Identifier (UUID)</td><td class="slds-cell-wrap" style="vertical-align:top;">A unique string of letters and numbers that is used to identify a beacon. This string is found on the beacon hardware. Enter the UUID exactly as listed when you create a beacon location. Also known as a Globally Unique Identifier (GUID).</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Major</td><td class="slds-cell-wrap" style="vertical-align:top;">A value that groups a related set of beacons.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Minor</td><td class="slds-cell-wrap" style="vertical-align:top;">A value that specifies a particular beacon within a major group.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Proximity Messaging</td><td class="slds-cell-wrap" style="vertical-align:top;">Proximity messaging uses Bluetooth technology to notify nearby mobile devices of their proximity to a Beacon device and causes the device to display a push notification.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Magic fence</td><td class="slds-cell-wrap" style="vertical-align:top;">A magic fence tells the app which nearby geofences and beacon GUIDs to download.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Geofence</td><td class="slds-cell-wrap" style="vertical-align:top;">A virtual perimeter for a real-world geographic area. A geofence uses the GPS capability on a user’s device to determine their position. MobilePush can deliver a message when the user enters or exits the geofence. Geofences can be used with beacons.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Known beacon</td><td class="slds-cell-wrap" style="vertical-align:top;">A beacon that the app is tracking.</td></tr></tbody></table>

#### See Also

- [Beacon Messaging](https://help.salesforce.com/s/articleView?id=mktg.mc_mp_beacons_overview.htm&release=264.0.0&type=5 "Beacons are physical devices that you position in the locations where you want your customers to receive messages. Beacons use a Bluetooth Low Energy (BLE) signal to broadcast a universally unique identifier (UUID) to a compatible app. Use beacons to send messages based on an individual’s location. When a device enters the range of the beacon, the device uses the broadcast UUID to trigger and display a message. Beacons provide a precise location around which to plan and execute your marketing activities. Because you know the exact location of the beacon, you can tailor your messages to better target your mobile app users.")
- [Create a Beacon Location](https://help.salesforce.com/s/articleView?id=mktg.mc_mp_create_a_beacon_location.htm&release=264.0.0&type=5 "Create beacon locations in Marketing Cloud Engagement to specify the physical location of your beacons.")
- [MobilePush Beacon Scenarios](https://help.salesforce.com/s/articleView?id=mktg.mc_mp_beacon_behavior.htm&release=264.0.0&type=5 "Learn more about what happens in different situations when you use beacons with MobilePush.")