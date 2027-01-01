---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2652407de7ae986c37860e9723b86ebf041b1f73f2796a2ee42655db9b36769b
title: Create Synchronized Data Sources in Contact Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_cab_creating_and_interacting_with_synchronized_data_sources.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_cab_creating_and_interacting_with_synchronized_data_sources.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 60e06752aa8e39c07a4fa5f90e599f11c20c2b6e67d9fe86ee7072a9a4e9663d
description: After you integrate Marketing Cloud Connect and link a data source in Contact Builder, your synchronized data source appears in the Data Sources section. This process takes some time to complete.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Create Synchronized Data Sources in Contact Builder

After you integrate Marketing Cloud Connect and link a data source in Contact Builder, your synchronized data source appears in the Data Sources section. This process takes some time to complete.

This process creates a data extension with one column for each field that you want to synchronize. The synchronized data extension uses the name of the synchronized object and adds the suffix Salesforce\_n, where _n_ indicates the copy number when used in a multi-org environment. For example, if you synchronize the Contact data source, that data source appears in Marketing Cloud Engagement as Contact\_Salesforce\_1.

To ensure that the object is available to sync, these criteria must be met.

- Queryable: True
- Creatable: True
- Retrievable: True
- Replicateable: True
- CustomSetting: False
    
    An object must have a CreatedDate field available for synchronizing.

All columns use the specified data type and data length. As you add, delete, or change data in Service Cloud or Sales Cloud, these changes occur in Engagement based on the Poll Schedule setting. Engagement also uses the same data model for your entities within the Contact Builder data model. Customer interactions in Journey Builder use the primary and foreign keys to define the relationships that add contacts to your journey.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_contact_data-264-0-0-production-enus/e08530f8-cc78-41c0-b86e-a9fa9d0681e6/images/icon_note.png)

Note You can’t change relationships between synchronized objects after the initial sync. When new objects are synchronized, object relationships are prioritized in this order:

- System-defined standard object relationships
- Standard reference ID fields, in alphabetical order
- Custom reference ID fields, in alphabetical order

1. In Contact Builder, click the **Data Sources** tab.
2. On the Synchronized tab, select the data source connected via account integration.
3. Click **Set Up Object**.
4. For the entity containing the data to bring into Contact Builder, click **Synchronize**.
5. Select the checkboxes next to the fields that you want to sync and click **Next**.
6. Filter the synchronized records you choose to import using the Records Collection buttons.
    
    - To import all records, select **All records**.
    - To import only records with an email address, select **All records with an email address**.
    - To import only records created after a specified date, select **All records created since** and specify the date.
    - To use a Boolean filter to import records, select **All records with** and enter the Boolean value. Select an attribute, set the operator, and choose **True** or **False**.
    
    For better performance, implement data filters on your synchronized records using the **Records Collection** buttons. You can choose a specified date that synchronizes only the records you need for your activities. Filter out any records that don’t include an email address record to prevent duplicate contact records in Engagement. Finally, you can use boolean filters to narrow the range of imported records.
7. Choose how often you want to synchronize data in the Poll Schedule dropdown menu.
8. Click **Save**.

Each data source displays both a name and the external API key for the object. Use these names to locate your information and manage your synchronized data extensions. Synchronized Data Sources displays row counts during the initial synchronization and refreshes every 30 seconds.

- **[Synchronized Object Relationship Priority](https://help.salesforce.com/s/articleView?id=mktg.mc_cab_synch_object_relationship_priority.htm&release=264.0.0&type=5)**  
    Contact Builder supports a single relationship between objects in an attribute group. When you synchronize Marketing Cloud Engagement with object data from another cloud, Synchronized Data Sources creates that single relationship between attributes using a predetermined priority.

#### See Also

- [Marketing Cloud Connect](https://help.salesforce.com/s/articleView?id=mktg.mc_co_marketing_cloud_connect.htm&language=en_US)
- [Connect the Clouds with Marketing Cloud Connect](https://help.salesforce.com/s/articleView?id=mktg.mc_co_connect_the_clouds.htm&language=en_US)
- [Salesforce Data Extensions in Marketing Cloud Connect](https://help.salesforce.com/s/articleView?id=mktg.mc_co_salesforce_data_extensions.htm&language=en_US)