---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b070dfcea48584275e942f8a39be789ad42fa1ba744a9be8f0361a857ec3f6ff
title: Create a B2C Commerce Data Stream
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_create_commerce_cloud_starter_bundle.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_create_commerce_cloud_starter_bundle.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 77ff0b925ea68a1e556db550455a0d58378ce432be8d4e68e51d35ea7f761815
description: The only way to create and map B2C Commerce data streams is to create a data bundle called B2C Commerce Order Bundle. This data bundle includes specific entities, some of which support custom field attributes for mapping to a data model object (DMO), and it doesn't allow for individual data stream deployment. This deployment requires you to be a Data 360 admin.
products:
  - Data 360
release: "264"
---
# Create a B2C Commerce Data Stream

The only way to create and map B2C Commerce data streams is to create a data bundle called B2C Commerce Order Bundle. This data bundle includes specific entities, some of which support custom field attributes for mapping to a data model object (DMO), and it doesn't allow for individual data stream deployment. This deployment requires you to be a Data 360 admin.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d87421e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d87421e72 ">To create a data stream</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d87421e72 ">Permission set: Data Cloud Architect</td>

          </tr>
        </tbody>
      </table>

1. Enable Commerce Einstein tracking in your B2C Commerce instance.
    
    The Order Bundle includes these entities:
    
    - Bundle Product (supports custom field attributes)
    - Goods Product (supports custom field attributes)
    - Master Product (supports custom field attributes)
    - Product Catalog
    - Product Category
    - Product Category Product
    - Product Option
    - Product Option Value
    - Product Product Option
    - Sales Order
    - Sales Order Customer
    - Sales Order Product
    - Sales Order Product Option Value
    - Customer Profile
2. In Data 360, go to the Data Streams tab and click **New**.
3. Select the B2C Commerce data source and click **Next**.
4. Select a B2C Commerce instance and click **Next**.
    
    Only a B2C Commerce production instance can be selected. If you have only one instance connected to Data 360, it’s selected by default.
5. Select the order bundle that includes the order, product, and customer data.
    
    If you have only one instance, its order bundle is selected by default.
6. Review the fields to include in your data stream, and deselect the fields that you don’t want.
7. To add a formula field, click **New Formula Fields**.
    1. Add a display name for the Field Label. Refer to the list of reserved field names below. Don't use any of the names from this list in your formula fields.
    2. If desired, update the Field API name.
    3. Enter the Formula Return Type, which is the field’s data type.
    4. Define a formula using the search function, attributes, and transformation formula options.
    5. Click **Save**.
8. Review the data stream and click **Next**.
9. Click **Deploy**.
    
    Allow at least 24 hours for the data to ingest.

When you establish a connection between B2C Commerce and Data 360, the B2C Commerce Connector ingests 30 days of historical data. For example, if you establish a connection on May 1, the connector ingests historical data from April 2 to May 1. From that date forward, the connector continues to ingest data.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note For customers who have opted out of tracking using the B2C Commerce standard do-not-track (DNT) cookie, the B2C Commerce Connector prevents data ingestion. If a customer opts in to data tracking, and later opts out, new data isn’t ingested into Data 360, but previously ingested data remains. Customers can use the Data 360 data deletion feature to remove user data.

**Reserved Field Names**: The following standard field names are reserved and can’t be used as B2C Commerce custom attributes when imported into Data 360. If custom attributes using reserved field names are encountered, this may cause inaccurate data to be ingested into Data 360, and require transforming the data for that field by, for example, creating a formula field.

- version
- productId
- tenantId
- masterProductId
- simpleProduct
- optionProduct
- mastered
- bundledProduct
- name
- shortDescription
- longDescription
- minOrderQuantityValue
- minOrderQuantityUnit
- stepQuantityValue
- stepQuantityUnit
- unit
- unitQuantityValue
- unitQuantityUnit
- unitMeasure
- taxClassID
- sku
- manufacturerName
- manufacturerSKU
- brand
- upc
- ean
- validFrom
- validTo
- createdDate
- modifiedDate

Rights of ALBERT EINSTEIN are used with permission of The Hebrew University of Jerusalem. Represented exclusively by Greenlight.

#### See Also

- [_Salesforce Help_: Salesforce B2B Commerce and D2C Commerce](https://help.salesforce.com/s/articleView?id=commerce.comm_intro.htm&language=en_US)
- [_Salesforce Help_: B2C Commerce Order Bundle Data Mappings](https://help.salesforce.com/s/articleView?id=data.c360_a_order_bundle_data_mappings.htm&release=264.0.0&type=5 "The B2C Commerce Order Bundle shows a sample of the key mappings organized by source objects. You can view all the mappings by reviewing your data streams after the bundle is deployed.")