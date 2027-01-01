---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ef1a6b173e8cd54799f0860332bdf61c55fb9f1948ec113779e01b6e7f151bb3
title: Switching Between Online and Offline Mode in the POS App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_settings_switching_between_online_and_offline_mode_in_the_pos_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_switching_between_online_and_offline_mode_in_the_pos_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8e52dbf9494d6d56d7fe71b8012c4429081694e43c0ebdf7196d2b17ed0a463a
description: Use automatic or manual methods to change the Point of Sale (POS) app to online or offline mode.
products:
  - Commerce
release: "264"
---
# Switching Between Online and Offline Mode in the POS App

Use automatic or manual methods to change the Point of Sale (POS) app to online or offline mode.

## Switching to Offline Mode—Automatic

You can switch the POS app to offline mode under these conditions:

1. In the hamburger menu, select the Offline Mode deep link and select "Auto Mode".
2. If no connection is detected, the switch to offline mode occurs immediately.
3. If the connection is found but the platform or CMS doesn't answer for more than 10 seconds, we try to use our health check API. If the health check request fails three times consecutively, each requested at 5-second intervals, the app initiates the switch to offline mode.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note More details about how the app detects offline can be found in [POS Offline Detection](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_pos_offline_detection.htm&release=264.0.0&type=5 "Point of Sale monitors the device network connection to determine connectivity status.").

## Switching to Offline Mode—Manual

The app can be manually switched to offline mode under these conditions:

1. In the hamburger menu, select the Offline Mode deep link and select "Offline Mode".
2. While launching the app, before tapping **Login / Enter Store**, the app shows a **Launch in Offline Mode** option. If you know that the internet is out, select **Launch in Offline Mode**.
3. If the intranet is up but the carrier is down, manually switch the app to offline mode.

## Switching to Online Mode

To switch the app to online mode:

1. In the hamburger menu, select the Offline Mode deep link and select "Auto Mode".
2. As soon as the iPad is connected to WiFi/Ethernet, the app switches back to online mode.
3. If the app switched to Offline mode even when connected to WiFi/Ethernet, it means there was a service outage. The app continues to monitor for network reachability in the background and switch to online as soon as the network is reachable. After five successful health check calls (at five-second intervals), to confirm stability, the app then switches back to online.