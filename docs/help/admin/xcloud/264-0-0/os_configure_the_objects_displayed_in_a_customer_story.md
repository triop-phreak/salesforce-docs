---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4e0eacda5948e40e54779d627beacb5a85ab689cf9eec13f44def17ae9025139
title: Configure the Objects Displayed in a Customer Story (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_configure_the_objects_displayed_in_a_customer_story.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_configure_the_objects_displayed_in_a_customer_story.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 222369c9a02fc1f77c0e95f707e7e3151f0b6de100e7bbf16055d51df183ff59
description: For the managed package runtime, configure Story Object Configuration when adding a Customer Story to a new page layout. For example, create new object configurations for the Opportunity object.
products:
  - Omnistudio
release: "264"
---
# Configure the Objects Displayed in a Customer Story (Managed Package)

For the managed package runtime, configure **Story Object Configuration** when adding a Customer Story to a new page layout. For example, create new object configurations for the Opportunity object.

To import standard customer story configuration settings from Static Resources in your org, see

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

[Import Customer Story Configuration Settings (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_import_customer_story_configuration_settings.htm&release=264.0.0&type=5 "For the managed package runtime, before updating a Customer Story Object Configuration for a new Customer Story, you can import the standard Customer Story Object Configuration from Static Resources. Download as a JSON file to upload to an object's home page.").

1. Navigate to Setup > Custom Settings in your org, and click **Story Object Configuration**.
2. Select **Manage**.
3. Select **New**.
4. Fill out the Story Object form. For example, for an Opportunity, enter the following data:
    
    - **Name**: Opportunity\_Event
    - **Detail Fields**: Description
    - **Parent Object Name**: Opportunity
    - **Has Owner**: checked
    - **Story Object Lookup Field**: WhatId
    - **Story Object Name**: Event
    - **Story Object Sort Field**: StartDateTime
    - **Summary Fields**: Title:Subject,Title\_Highlight:Type,Subtitle:Location
5. Click **Save**.
6. Click **Back to List**.
7. Repeat Steps 1-6 for **Opportunity\_Note** and **Opportunity\_Task** using the values below:
    
    - **Name**: Opportunity\_Note
    - **Detail Fields**: Body
    - **Parent Object Name**: Opportunity
    - **Has Owner**: checked
    - **Story Object Lookup Field**: ParentId
    - **Story Object Name**: Note
    - **Story Object Sort Field**: LastModifiedDate
    - **Summary Fields**: Title:Title
    - **Name**: Opportunity\_Task
    - **Detail Fields**: Description
    - **Parent Object Name**: Opportunity
    - **Has Owner**: checked
    - **Story Object Lookup Field**: WhatId
    - **Story Object Name**: Task
    - **Story Object Sort Field**: ActivityDate
    - **Summary Fields: Title**:Subject,Title\_Highlight:Status,Subtitle:Priority,Type:Type

- **[Customer Story Configuration (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_customer_story_configuration.htm&release=264.0.0&type=5)**  
    For the managed package runtime, the following tables describe the settings you can configure for customer story objects.
- **[Import Customer Story Configuration Settings (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_import_customer_story_configuration_settings.htm&release=264.0.0&type=5)**  
    For the managed package runtime, before updating a Customer Story Object Configuration for a new Customer Story, you can import the standard Customer Story Object Configuration from Static Resources. Download as a JSON file to upload to an object's home page.