---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d778fbb9dacf5ace4496fd0c65476c8727d2527aaa506715c0a2e7de3b8408e7
title: Configure Caching for a Data Mapper
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_configure_caching_for_data_mappers.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_configure_caching_for_data_mappers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4f7c75977c16ead5d23f1817f4a76c5f254c5ee3e35b3df1d47ced47efe1c333
description: To configure top-level caching for a Data Mapper, go to the Procedure Configuration and set the Salesforce Platform Cache Type and Time To Live In Minutes properties.
products:
  - Omnistudio
release: "264"
---
# Configure Caching for a Data Mapper

To configure top-level caching for a Data Mapper, go to the Procedure Configuration and set the **Salesforce Platform Cache Type** and **Time To Live In Minutes** properties.

1. Go to the Data Mapper configuration page and click **Options**.
2. Set the **Salesforce Platform Cache Type** to one of these:
    
    - **None** — For no caching
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)
        
        Note
        
        Do not cache when working with confidential or regulated information unless security settings are enforced.
    - **Session Cache** — For data related to users and their login sessions
    - **Org Cache** — For all other types of data
        
        ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_important.png)
        
        Important
        
        Use Org Cache only for non-sensitive data.
3. Specify a value for **Time To Live In Minutes**. This setting determines how long data remains in the cache. The minimum value is 5. Default and maximum values depend on the cache type:
    
    - **Session Cache** — The default value is 5. The maximum value is 480, equivalent to 8 hours. The cache is cleared when the user's session expires regardless of this value.
    - **Org Cache** — The default value is 1440, equivalent to 24 hours. The maximum value is 2880, equivalent to 48 hours.
4. Configure field-level security to check the user's access permissions for the fields before executing the Data Mapper. Selecting this option disables the Org Cache, but not the Session Cache.
5. To include null values in the Data Mapper response, select **Overwrite target for all null inputs**.
6. Save your changes.
7. To observe the effects of caching when testing the Data Mapper, deselect **Ignore Cache**.