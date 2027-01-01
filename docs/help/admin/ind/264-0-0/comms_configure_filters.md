---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 09e68c0aac880cd0a373ee4a7d5ff8d5d8a70833c6b3d9a060d97996be9c30d0
title: Configure Filters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_configure_filters.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_configure_filters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4f87c0cab1cc8a39367184948beb7b7ae3c02ff74846d3232ec73b544c8d9285
description: For any grouping object, you can customize filters.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Configure Filters

For any grouping object, you can customize filters.

![You can filter the Service Point List by Load Profile, Utility Provider, Voltage Level, Key at Premises, and other properties.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/configuring_filters.png)

For example, the default set of fields used to filter Service Points include:

- Service Point.LoadProfile
- Service Point.MeterType
- Service Point.UtilityProvider
- Service Point.ServiceType
- Service Point.VoltageLevel

To configure filters:

1. Follow steps 1 through 6 listed in [Customizing the Field Settings](https://help.salesforce.com/s/articleView?id=ind.comms_configure_field_settings_for_display_columns.htm&release=264.0.0&type=5 "For any grouping object, you can configure existing Multi-Site field settings for table columns that are displayed on the group page by default, or you can add new fields to the table. To configure grouping objects, see the previous section.").
2. For Feature, enter MultiServiceFilterFields. For example, the Voltage Level Filter uses the MultiServiceFilterFields Feature.
    
    ![On the Field Settings Edit page, Name is Voltage Level Filter, Feature is MultiServiceFilterFields, Field Name is vlocity\_cmt\_\_VoltageLevel\_\_c, Inclusion and IsEditable are checked, Object Name is vlocity\_cmt\_\_ServicePoint\_\_c, and Sequence is 7.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/voltage_level_filter.png)
3. Click **Save**.
    
    The new filter is added to the Field Settings list.