---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 69cfff1172b4a27b129122e5e5d0cf43b55aec3cd702cc444adb89a2f09e995d
title: Select Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fse_data_exporter_select_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fse_data_exporter_select_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e469e0e5ba5265d2c32326f1e270b29adf8ccac1a642b22541cd88e7d4a02bfc
description: Select the objects to export.
products:
  - Field Service
release: "264"
---
# Select Objects

Select the objects to export.

The list of objects is a set of objects that are accessible to the admin and that aren’t product-protected. It contains a list of standard and custom objects. Ideally, objects that don’t have any data should be labeled in the list accordingly. However, this option is currently not available (see [Known Issues](https://help.salesforce.com/s/articleView?id=service.fse_data_exporter_known_issues.htm&release=264.0.0&type=5 "Review the known issues for the Data Exporter tool.")).

![Select Objects](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_clicksoftware_field_service_edge-264-0-0-production-enus/cc0671e5-9790-4bc7-b04a-272b96d78220/support_clicksoftware_field_service_edge/images/data_exporter_select_objects.png)

**» To select the objects to export**:

1. From the list, select the objects that you want to export or select **FSE Object** to export all the objects. You can filter objects by Object Type or by Object with Filter. You can also search for an object by entering its name in the search box.
2. If you want to export only specific records for objects of type Business Object, you can apply an additional [filter](#shared "Share the filters created for your objects. These filters are stored and managed as system filters and are available to all users.").
    1. Click the object’s filter icon.
    2. In Filters Management, add a new filter and enter the filter criteria.
    3. Click **Save**. You can add more filters as needed.
    4. Click **Apply**.
3. Click **Continue**.

## Use Shared Filters

Share the filters created for your objects. These filters are stored and managed as system filters and are available to all users.

Admin users who access and use the Data Exporter Tool for migrating objects to Salesforce Field Service can share configuration and expedite the object extraction process, while improving collaboration.

1. Review and select the objects for extraction to identify which objects can benefit from filters that can be used by multiple people during the migration lifecycle.
2. Click the arrow to save the required filter as a shared filter.
    
    ![Share filters](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_clicksoftware_field_service_edge-264-0-0-production-enus/cc0671e5-9790-4bc7-b04a-272b96d78220/support_clicksoftware_field_service_edge/images/data_exporter_shared.png)

Considerations:

- Each filter that’s created is tagged as a system filter and is then shared across the entire solution.
- The shared filters are automatically prefixed with "~D\_EXP - " followed by the object’s display name, making them easy to track and manage.
    
    ![Prefix for shared filters](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_clicksoftware_field_service_edge-264-0-0-production-enus/cc0671e5-9790-4bc7-b04a-272b96d78220/support_clicksoftware_field_service_edge/images/data_exporter_shared_prefix.png)
- The prefix ensures that Data Exporter filters appear at the end of the filter list when viewed in other modules, keeping them organized and non-intrusive.
- Admin users can also use the personalized filter option. These filters are saved to their user state and visible only to them.
- Admin users can delete shared filters.
- The shared filters are stored alongside filters from other modules under the `ObjectFilterConfiguration_SO` object.
- You can’t delete the prefix. If a user tries to remove the prefix when renaming a filter, the system automatically adds it again to maintain consistency.