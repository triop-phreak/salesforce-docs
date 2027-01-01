---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ec1d11067a973b98f5202cb2a2604485bbe1c3ad054fdb0c02cdc72150dc6a4
title: Manage Field Service Asset Attributes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_asset_attrib.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_asset_attrib.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 793211e1b1505fa00407a5e7fd73c5bc509c51f8ba4ca93f8454162a925de01f
description: Improve asset management and help mobile workers efficiently repair and maintain assets by defining and monitoring asset attributes that represent asset health and performance. Then, define threshold monitoring based on recordset filter criteria and track threshold compliance for multiple asset attributes.
products:
  - Field Service
release: "264"
---
# Manage Field Service Asset Attributes

Improve asset management and help mobile workers efficiently repair and maintain assets by defining and monitoring asset attributes that represent asset health and performance. Then, define threshold monitoring based on recordset filter criteria and track threshold compliance for multiple asset attributes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

Watch the video to see how to use asset attributes to track asset health and performance.

With Field Service asset attributes, product and asset managers can measure, track, and monitor the health and performance of assets. Use asset attributes to track and analyze large numbers of attributes for products or assets. An asset can have multiple attributes that represent an asset’s health and performance.

Asset attributes help mobile workers better understand the condition of assets and let them repair and maintain those assets in the field more efficiently. They also enable asset managers to shift to proactive, and ultimately predictive, service models that promote higher equipment uptime and compliance.

Use custom fields to characterize all assets that share characteristics. They can track slower-changing aspects of health, such as software version, or real-time performance values, such as temperature and pressure. Asset attributes can vary by product and asset and track faster changes.

Each asset attribute has a definition and a value. The definition describes the value and determines its data type. Attribute values appear in the Asset Attributes related list on the asset record.

After defining asset attributes, create thresholds that are based on attributes to monitor your asset’s health and performance. For example, define a threshold based on engine temperature or engine pressure and then track the engine for faults. With thresholds, you can see when and where issues occur and take action to prevent or address them.

1. **[Set Up Asset Attributes](https://help.salesforce.com/s/articleView?id=service.fs_asset_attrib_set_up.htm&release=264.0.0&type=5)**  
    Configure your Asset Attributes settings and enable user permissions.
2. **[Create Attribute Definitions](https://help.salesforce.com/s/articleView?id=service.fs_asset_attrib_create_def.htm&release=264.0.0&type=5)**  
    Define the value and data type of an attribute definition before you add it to an asset attribute.
3. **[Create Asset Attributes](https://help.salesforce.com/s/articleView?id=service.fs_asset_attrib_create_attrib.htm&release=264.0.0&type=5)**  
    Create an asset attribute by associating it with an attribute definition on the asset record.
4. **[Manage Threshold Monitoring for Field Service Asset Attributes](https://help.salesforce.com/s/articleView?id=service.fs_asset_attrib_manage_monit.htm&release=264.0.0&type=5)**  
    Set up monitoring based on recordset filter criteria defined for asset fields and asset attributes. Recordset Filter Criteria Monitoring uses the thresholds defined by recordset filter criteria for the fields and attributes to determine whether they’re within the defined thresholds.
5. **[Asset Attributes Limitations and Considerations](https://help.salesforce.com/s/articleView?id=service.fs_asset_attrib_manage_monit_consider.htm&release=264.0.0&type=5)**  
    Before you set up Asset Attributes, review its limitations and considerations.