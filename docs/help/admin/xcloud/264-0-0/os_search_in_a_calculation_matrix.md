---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 59a8385848e182efb1b44be597e545815fa8a0e48210e6e1d010c596e63215bf
title: Search in a Calculation Matrix (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_search_in_a_calculation_matrix.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_search_in_a_calculation_matrix.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 63a95892022fdd47ffa469b129ff9f09e0ea271f80cd9771daaa28545493697c
description: For the managed package runtime, you can search for specific values in a calculation matrix that has many rows.
products:
  - Omnistudio
release: "264"
---
# Search in a Calculation Matrix (Managed Package)

For the managed package runtime, you can search for specific values in a calculation matrix that has many rows.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. Find the column or columns for which you want to restrict values.
2. Enter the value you're looking for into the field next to the magnifying glass.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
    
    Note
    
    Don't use wildcards when you search in a matrix. Use exact values.
3. Click the **Search** button above the columns.
    
    Vlocity displays the matrix rows containing the specified value in the selected column.
4. If your search returns no results, note the following:
    
    - By default, Vlocity returns only the first 2000 results of your search.
    - For multi-column searches, Vlocity searches one column at a time, in order.
        
        You can enter search parameters into multiple columns and click **Search**. Vlocity searches the first column, then uses the second parameter to search the results from the first column.
5. To improve search results:
    
    - Set the General Setting `CalculationMatrixRowPrettify` = `true` (if it's set to false).
        
        1. To set this setting, go to **Setup** | **Custom Settings** | **General Settings** | **Manage**.
        2. Either add the setting manually, or if it exists already, edit it.
    - For calculation matrices created before the Summer '19 release, click the **Update JSON** button before you search.