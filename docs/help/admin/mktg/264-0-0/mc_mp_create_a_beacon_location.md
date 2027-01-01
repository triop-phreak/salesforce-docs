---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e41987035f6b5f50ee2df14f72a7970e256ac88fb2417d6fe36c34a3c8c750ae
title: Create a Beacon Location
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_mp_create_a_beacon_location.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_mp_create_a_beacon_location.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0b3c5dcad10c3e366ed32be93b5ef4476643adc3cb11dd99b35d5488476640a6
description: Create beacon locations in Marketing Cloud Engagement to specify the physical location of your beacons.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Create a Beacon Location

Create beacon locations in Marketing Cloud Engagement to specify the physical location of your beacons.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/images/icon_note.png)

Note Configure your beacon hardware according to the manufacturer’s specifications before you set up beacon locations.

1. In MobilePush, on the Location tab, click **Create Location**.
2. Click **Beacon**.
3. Type the name or address of your beacon location, or drag the marker onto the map.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/images/icon_note.png)
    
    Note Beacons can have a radius of up to 50 meters.
4. Click **Select**.
5. Enter a name for the beacon.
6. Enter the beacon UUID into the **GUID** field. Enter this unique identifier assigned to your beacon exactly as noted on the hardware itself. You can use the same UUID value across multiple beacons.
    
    If you don’t enter the exact values listed on the beacon hardware for the **GUID**, **Major**, and **Minor** fields, MobilePush can’t deliver the correct message to the beacon and mobile app. Ensure that the values in MobilePush exactly match the values on the beacon hardware before conducting your beacon-related marketing activities.
7. By default, the **Description** field contains the latitude and longitude of the beacon location. You can change the description to name your beacon or leave the default value.
8. Enter the **Major** and **Minor** values for your beacons. These values must match the values assigned to your beacon exactly as noted on the hardware itself.
9. Review your beacon information on the provided map to ensure that it’s correct.
10. Save the beacon location.

#### See Also

- [Beacon Terminology](https://help.salesforce.com/s/articleView?id=mktg.mc_mp_beacon_terminology.htm&release=264.0.0&type=5 "Definitions of common beacon terms used in MobilePush in Marketing Cloud Engagement.")
- [Create a Beacon Message](https://help.salesforce.com/s/articleView?id=mktg.mc_mp_create_a_beacon_message.htm&release=264.0.0&type=5 "Complete these steps to create a message in MobilePush that users receive when they come near your beacon. Save your message at any point and return to it later. To use custom sounds, OpenDirect, or Custom Keys, enable them for your app before you create a message.")
- [Edit a Beacon Location](https://help.salesforce.com/s/articleView?id=mktg.mc_mp_edit_a_beacon_location.htm&release=264.0.0&type=5 "Follow these steps in MobilePush to edit details about a beacon’s location, such as the beacon’s name and description and the GUID, major, and minor values listed on the hardware.")
- [Delete a Beacon Location](https://help.salesforce.com/s/articleView?id=mktg.mc_mp_delete_a_beacon_location.htm&release=264.0.0&type=5 "Learn when and how to delete a beacon location in MobilePush.")