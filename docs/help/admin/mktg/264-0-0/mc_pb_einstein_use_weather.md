---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 25d6e291ac2d80c5574e964edf0dfced1cb74597223142a81fdd09ee56eb2029
title: Use Local Weather Conditions to Target Assets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pb_einstein_use_weather.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pb_einstein_use_weather.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 941568c306fbf1dc5f2a3b62e6bd52883718ae994862f00828f3fefde5ea78fc
description: You can target assets based on the weather forecast and conditions for a subscriber’s location. For example, you can promote sunscreen when the Ultraviolet (UV) index is high or promote raincoats when there’s a 75% chance of rain in the next five days.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Use Local Weather Conditions to Target Assets

You can target assets based on the weather forecast and conditions for a subscriber’s location. For example, you can promote sunscreen when the Ultraviolet (UV) index is high or promote raincoats when there’s a 75% chance of rain in the next five days.

To use targeted weather, the profile attributes must include location information, such as the city, postal code, state, country, or latitude and longitude. Learn more about supported location information in [Manage Profile Attributes](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_manage_profile_attributes.htm&release=264.0.0&type=5 "You can add and edit attribute values.").

[Add weather condition attributes to the asset](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_add_an_asset_attribute.htm&release=264.0.0&type=5 "Help Einstein make the best, most context-rich selections by adding attributes to your assets. An attribute is metadata about an asset that helps Einstein categorize it, making selections smarter when paired with subscriber profile information.") in one of four ways.

- Use temperature ranges to differentiate hot versus cold days using the forecasted daytime high.
- Use precipitation ranges to define the chance of any type of precipitation. Or define a precipitation range for a specific type of precipitation, including rain, snow, ice, and thunderstorms.
- Use indices to determine appropriate activities given the forecast. For example, UV Index is High, or Golf Weather is Good, or Asthma is At Risk.
- Set alarms to trigger when a weather condition meets or exceeds a threshold.

The weather service uses the subscriber location information provided in the customer profile data extension to look up forecasted weather conditions and uses metadata on the image asset for targeting purposes. See [Sync Your Customer Profile Data Extension](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_sync_your_consumer_profile_data_extension.htm&release=264.0.0&type=5 "If your organization has consumer or customer profile data that you want Einstein Content Selection to use when making selections, sync the sendable data extension that contains your customer profile data. When the data extension gets updated, sync it again so Einstein has the latest profile data. Or set up automatic daily profile syncing so you don’t have to.") for more information.

These indices are supported only in the U.S. and Europe.

- Air quality
- Grass pollen
- Ragweed pollen
- Mold
- Tree pollen

For each asset class, use configuration options to manage the forecast period and how to target subscribers when weather conditions can’t be retrieved for the subscriber. See [Manage Asset Classes](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_manage_asset_classes.htm&release=264.0.0&type=5 "You can add, modify, archive, and restore asset classes.") for more information.

- **[Disable or Pause the Einstein Content Selection Weather Feature](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_einstein_disable_weather.htm&release=264.0.0&type=5)**  
    Disabling the weather feature permanently removes all weather-related metadata. If you don’t want to lose your weather-related metadata, you can pause the feature.
- **[Get Started with Weather to Target Assets](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_einstein_setup_weather.htm&release=264.0.0&type=5)**  
    Before you can use local weather forecasts and conditions to target assets, complete these setup items.

#### See Also

- [Accuweather API](https://developer.accuweather.com/documentation/index-categories)
- [Weather Alarm Thresholds](https://developer.accuweather.com/documentation/weather-alarm-thresholds)