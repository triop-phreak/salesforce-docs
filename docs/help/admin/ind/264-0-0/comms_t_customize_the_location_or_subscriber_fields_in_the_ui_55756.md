---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8fa4fa1522153af8a58bf827c29de19016a3ac3f00170dc50665848dca6d1f70
title: Customize the Location or Subscriber Fields in Enterprise Sales Management (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_customize_the_location_or_subscriber_fields_in_the_ui_55756.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_customize_the_location_or_subscriber_fields_in_the_ui_55756.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8d4bffcc147bbde347c1e69b253fa87e86fdc912b42d5669cdf1e6320727b95a
description: In your Enterprise Sales Management org, the information displayed on the Location and Subscriber pages is determined by the field sets used by the Quote Member or Order Member object. These objects also determine the fields that are mapped when you upload locations or subscribers in a file.
products:
  - Communications
release: "264"
---
# Customize the Location or Subscriber Fields in Enterprise Sales Management (Managed Package)

In your Enterprise Sales Management org, the information displayed on the Location and Subscriber pages is determined by the field sets used by the Quote Member or Order Member object. These objects also determine the fields that are mapped when you upload locations or subscribers in a file.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

The Quote Member objects are created and configured by default. You can use these objects as is. However, you can also customize the field sets used by these objects. This allows you to provide additional information in your CSV or XLSX file, which can be easily mapped to the corresponding fields.

To customize the fields used by these objects in the Member Upload Location or Member Upload Subscriber field set:

1. In your Enterprise Sales Management org, go to **Settings** and click **Setup**.
2. Click **Object Manager**.
3. In **Quick Find**, enter Quote and click **Quote Member**.
    
    Or, enter Order and click **Order Member**.
4. Click **Fields & Relationships** to view the available fields. You can create new custom fields, if necessary.
5. Click **Field Sets**.
6. Select the field set that you want to modify. To modify the fields on the Location page, select **Member Upload Location**. To modify the fields on the Subscriber page, select **Member Upload Subscriber**.
7. Drag and drop fields to add, remove, or reorder them in the field set.
8. When you’re done, click **Save**.
9. For your changes to be visible, update the cache in the QuoteMemberGetFields Integration Procedure. This Integration Procedure uses the org cache by default and the time to live is set to 1440 minutes, which is 24 hours. So if you don't update the cache setting here, you might not see your changes right away. To update the cache settings in the Integration Procedure:
    1. In the App Launcher, enter Integration and click **OmniStudio Integration Procedures**.
    2. Go to **QMgetFields/WFieldLabel**, expand the node and click the active version of this Integration Procedure.
    3. In the **Procedure Configuration** element, click **Deactivate Version**.
    4. In the Cache Configuration section, in **Salesforce Platform Cache Type**, select the blank value.
    5. In Time To Live In Minutes, enter 5.
    6. Click **Save** and then click **Activate Version**.
10. Create an enterprise quote or enterprise order. Verify that the new fields are displayed as columns on the Location or Subscriber page.

- **[Configuration of Custom Topics and Defaults for the Displaying Picklist (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_set_custom_topics_and_defaults_for_the_displaying_picklist.htm&release=264.0.0&type=5)**  
    Customize the Displaying picklist in Enterprise Sales Management by defining custom topics and default selections for the Summary tab and Location and Subscriber tables by using integration procedures in Classic and Guided journeys.
- **[Customization of Displaying Picklist Topics and Defaults for Location and Subscriber Tables (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_customize_displaying_picklist_topics_and_defaults_for_location_and_subscribers_tables.htm&release=264.0.0&type=5)**  
    Tailor the Displaying picklist for Location and Subscriber tables in Enterprise Sales Management by associating existing fields with custom displaying picklist topics and setting default views.
- **[Configure and Use Link Fields in Location or Subscriber Tables (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_configure_and_use_hyperlink_fields_in_location_or_subscriber_tables.htm&release=264.0.0&type=5)**  
    To help users go directly to relevant internal or external pages from within the Location or Subscriber tables in Enterprise Sales Management, add columns to the tables that show clickable URLs. The configuration involves creating a custom URL field and adding it to the relevant integration procedure, with a specific step name that varies for Classic and Guided journeys.
- **[Add Topics to Location and Subscriber Tables in Enterprise Sales Management](https://help.salesforce.com/s/articleView?id=ind.comms_add_topics_to_location_and_subscriber_tables_in_enterprise_sales_management.htm&release=264.0.0&type=5)**  
    To help your users easily find specific information, add and configure additional topics for the location and subscriber tables by extending the b2bSampleApp and b2bDataTableWrapper components in Lightning web component.