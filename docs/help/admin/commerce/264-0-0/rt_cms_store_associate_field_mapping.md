---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4040b9f3086a0c52e6f0bf768e7b0de4a800e7cb88715598be069c0100ca2ffb
title: Creating and Managing Store Associates via Feed File
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_store_associate_field_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_store_associate_field_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 871f6eb43a16ad4f1de8f7017ffeb2b4099fe45b4ba05c8528434679d1d09981
description: Use a feed file to load a store associate's data into the Point of Sale CMS platform.
products:
  - Commerce
release: "264"
---
# Creating and Managing Store Associates via Feed File

Use a feed file to load a store associate's data into the Point of Sale CMS platform.

A store's data can be fed into the Point of Sale platform through a feed file:

- Create a store associates [feed file](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_manage_overview.htm&release=264.0.0&type=5 "A feed file contains data like products, categories, or stores. Point of Sale ingests different types of feed files in different configurations. Depending on the feed type, uploading a new file can either replace or upsert the existing data.").
- Map the attributes in the feed file with Point of Sale fields using [Field Mappings](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_manage_overview.htm&release=264.0.0&type=5 "The raw columns or attributes inside the feed file are transformed and mapped onto fields that the Point of Sale backend understands.").
- Run the feed using [Manual Upload](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_manage_manual_run.htm&release=264.0.0&type=5 "Sometimes you need to run a data feed right away. You can manually run data feeds in Point of Sale to update your data immediately, rather than waiting for the next scheduled run. Implement these steps when you need the most current data.") or [Scheduled Upload](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_manage_schedule.htm&release=264.0.0&type=5 "Schedule your data feeds in Point of Sale so that you have the most up-to-date data. Select a runtime that meets your business needs. Get advice on creating the schedule. When no longer needed, delete a schedule.").

## Store Associate Field Mapping

- Is\_active
    
    - Map active field value to 1/0 if the feed isn’t using 1/0 as a value
    
    ![Set is\_active field value for Store Associate](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_is_active_mapping.png)
- HireDate and TerminationDate
    
    - Map date format used in feed to epoch type (milliseconds)
    
    ![Set HireData field for Store Associates](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hire_termination_date.png)