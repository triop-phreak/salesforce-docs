---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 92a92286d0028f67e05d4b9de7e5725a113a4949d9fe49adc5f6ad620e6e8b8a
title: Add a Source Field
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_add_new_source_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_add_new_source_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6976676dd03ea40ca5267a605819bfbf2cf9ebaa1e970640f64893881ff668cb
description: After your schema is created in Data 360, you can add source fields to the data stream as needed. When you add a field to an object in a connected Salesforce CRM org, make sure that the correct permissions are set for the field.
products:
  - Data 360
release: "264"
---
# Add a Source Field

After your schema is created in Data 360, you can add source fields to the data stream as needed. When you add a field to an object in a connected Salesforce CRM org, make sure that the correct permissions are set for the field.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

To add permissions, see [Enable Object and Field Permissions to Access Salesforce CRM in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_enable_user_permissions_external_salesforce_org.htm&release=264.0.0&type=5 "When you connect to an org, the Data Cloud Salesforce Connector permission set is created to allow access to Data 360 objects and fields. You can edit the Data Cloud Salesforce Connector permission set to meet your organization’s needs."). For Amazon S3 or Google Cloud Storage (GCS) data streams, you can add source fields either manually or after they’re discovered by Data 360. Data 360 notifies you when newly discovered fields are available in your S3 or GCS files to add to your data stream. Records start showing values for the new source fields from the point in time when the fields are added to the data stream.

1. From the data stream details page, click **Add Source Fields**.
    1. For GCS or S3 data streams, select **Add Fields Manually** or **Add Discovered Fields**.
2. If you're adding the fields manually, enter the file name to pull the source schema from, and click **Verify**. The file name must match the file in your directory.
    
    Data 360 processes the file and shows the list of source fields that are in the file.
3. Select the fields that you want Data 360 to add to the source schema.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_tip.png)
    
    Tip For Auto Discovered Fields, the Field Last Detected column lets you know when Data 360 last detected the field in your data source. This information can help you determine if a field has relevant data to add to your data stream. Use this information to make sure you’re adding the desired field to your data stream.
4. Review the suggested data type for each field carefully. You can’t change the data type after the field is added to the schema. If the suggested data type is incorrect, you can override it.
5. Click **Save**.

The new source fields are added to your data stream’s source schema. If a data stream refresh fails due to a missing field, disable the field.

#### See Also

- [_Salesforce Help_: Disable a Data Stream Field](https://help.salesforce.com/s/articleView?id=data.c360_a_disable_data_stream_fields.htm&release=264.0.0&type=5 "If a field is no longer required in a data stream, you can disable it. Disabling a field removes it from the data stream, and no new data is ingested. You can’t assign the name of a disabled field to a new field.")