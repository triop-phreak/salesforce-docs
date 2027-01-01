---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 65445da1801768691b6a24551a1387070493ff9b963ca8dd6110710bddb808b2
title: Find the Id of a Community (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_find_the_id_of_a_community.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_find_the_id_of_a_community.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3f2745e2b733e2175b976325ac97a69da5a7a68d5c5cc55b7934001f35761a00
description: For the managed package runtime, to find the Id of a community, you must run a query in the Developer Console.
products:
  - Omnistudio
release: "264"
---
# Find the Id of a Community (Managed Package)

For the managed package runtime, to find the Id of a community, you must run a query in the Developer Console.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. In Lightning Experience, click the gear icon. In Salesforce Classic, click the user menu. In either case, select **Developer Console** from the menu.
2. Click the **Query Editor** tab near the bottom of the Developer Console window.
3. Enter the following query in the Query Editor pane:
    
    ```
    SELECT Id,Name FROM Network
    ```
    
    The Ids and Names of all the Communities in the org are listed.
4. Find the Name of the Community, then copy its Id.