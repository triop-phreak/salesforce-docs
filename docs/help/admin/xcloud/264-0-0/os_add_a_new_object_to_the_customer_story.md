---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7f7b577008c46d7c25d26adc7c23cb645a9621101c81cdf3864f2df14c44732d
title: Add a New Object to the Customer Story (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_add_a_new_object_to_the_customer_story.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_add_a_new_object_to_the_customer_story.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 09bf3ead8b3e4c5f1385c5e904e885b0b88dfa9e7103ff55b1b3f655a9de0571
description: For the managed package runtime, the Customer Story includes default customer activities depending on your org's industry. You can also add new story objects to the timeline. Use the Story List Page Limit custom setting to set the maximum number of records returned per story object.
products:
  - Omnistudio
release: "264"
---
# Add a New Object to the Customer Story (Managed Package)

For the managed package runtime, the Customer Story includes default customer activities depending on your org's industry. You can also add new story objects to the timeline. Use the Story List Page Limit custom setting to set the maximum number of records returned per story object.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

If person accounts are enabled, and you want to add a story object to a person account, add a new story object as if Contact were the Parent Object. For Parent Object Name, enter Account. For Parent Object Field, enter PersonContactId.

1. In your org, go to Setup > Custom Code > Custom Settings.
2. Click **Story Object Configuration**.
3. Click **Manage**.
4. Click **New**.
5. Enter values for these fields:
    
    - **Name**: Enter the visible name of the new field, such as Opportunity\_Event.
    - **Detail Fields**: Enter an API name for the field that shows a summary of the record. For example, Description.
    - **Has Owner**: If this object has an owner, check the checkbox.
    - **Parent Object Name**: Enter the name of the parent object from which to pull data, such as Opportunity.
    - **Story Object Name**: Enter the name of the parent's child object from which to pull data, such as Event.
    - **Story Object Lookup Field**: Enter the field name of the lookup field of the object set in **Story Object Name**, such as WhatId.
    - **Story Object Sort Field**: Enter the name of the field to sort on the object entered in **Story Object Name**, such as StartDateTime.
    - **Summary Fields**: Enter the fields to display in the Customer Story. Enter data as a comma-separated list with no spaces, such as Title:Subject,Title\_Highlight:Type,Subtitle:Location.
    
    For a complete list of field descriptions and sample values, see[Customer Story Configuration (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_customer_story_configuration.htm&release=264.0.0&type=5 "For the managed package runtime, the following tables describe the settings you can configure for customer story objects.").
6. Click **Save**.

What’s next: Add the new object to the story-slds card layout. See [Add a New Object to the Story-SLDS Component (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_add_a_new_object_to_the_story_slds_component.htm&release=264.0.0&type=5 "For the managed package runtime, clone and modify the story-slds card layout to add a new story object to the Customer Story timeline. The Vlocity Customer Story displays a timeline of all interactions with a customer in a single, chronological feed. Update the maximum number of records returned per story object with the pageSize parameter.").