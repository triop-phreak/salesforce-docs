---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 10c8ee6cd80abbcecf53c208dd7fe002311d4a139ff490ee192bcfb8cdac18df
title: New and Changed Connect REST APIs in Media Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_media_connect_api_resources.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_media_connect_api_resources.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 74b25b03e880153239d86687068b93a802bb8da230eeb591013d8fe1018d6b4b
description: Learn more about the new resources available with Media Cloud.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# New and Changed Connect REST APIs in Media Cloud

Learn more about the new resources available with Media Cloud.

## Connect REST API Enhancements

Availability Status Mapping

Added ratio-based AvailabilityStatus mapping through AdAvailsConfig to set the status and icon on AdQuoteLine.

Targeting Inclusion Flag

Added isIncluded (true/false) support to include or exclude targeting in MuleSoft Direct for Google Ad Manager.

Ad Space Group Support

Added isGroup (true/false) to adSpaceSpecifications. Mule maps it to adUnitId or targetedPlacementIds, and ASM maps identifiers to adUnitId (Ad Space) or placement\_id (Ad Space Group).

Postal Code Targeting

Added postal code support to targeting in API specifications. Mule maps the postal codes to Google Ad Manager geoTargeting.

MaxDuration and Skippable Support

Added MaxDuration and Skippable for video/audio AdQuoteLine items. The UI captures these values, and the API sends them as digitalAttributes.