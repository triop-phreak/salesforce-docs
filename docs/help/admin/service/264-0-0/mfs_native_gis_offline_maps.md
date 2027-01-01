---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f1ea40f8f672e53e3d7916be14b1f712c0b12a01a0ab570413408b4f4b89b3f5
title: Offline Maps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_native_gis_offline_maps.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_native_gis_offline_maps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 565f3d6083f84c035d65a629f9b91544390483662fe6ee954ae4a7202be14e97
description: Every 24 hours, the Field Service mobile app evaluates whether your offline map covers the locations for a mobile worker's upcoming service appointments. If the app detects that the map area is insufficient for the next 24 hours of work, it prompts them to replace the current map with a new one that includes the relevant area.
products:
  - Field Service
release: "264"
---
# Offline Maps

Every 24 hours, the Field Service mobile app evaluates whether your offline map covers the locations for a mobile worker's upcoming service appointments. If the app detects that the map area is insufficient for the next 24 hours of work, it prompts them to replace the current map with a new one that includes the relevant area.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> Edition with the Asset Service Lifecycle Management add-on license, or in <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note Mobile workers can also manually download or refresh their map area at any time.

## How Map Data Stays Current

What mobile workers see on the map depends on whether they're online or offline and where the data comes from. A record that mobile workers create or update themselves always appears on their map, in either mode.

Online, mobile workers always see the most current data. The map refreshes each time they open it, and they can refresh it manually by pulling down.

Offline, whether mobile workers see other users' changes depends on the data source.

Salesforce data

Other users' changes appear only after a briefcase sync completes.

ArcGIS data

Other users' changes appear after a manual refresh or the automatic refresh that runs every 24 hours.

The 24-hour refresh interval is fixed and can't be shortened. To get the latest data sooner, mobile workers can refresh the map manually.