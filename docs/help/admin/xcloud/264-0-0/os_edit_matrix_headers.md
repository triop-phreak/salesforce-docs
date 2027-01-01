---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 530857e2abe95a41287bbaccd5135995c10f927df96fb8146ed1e99ab837b7d4
title: Edit Matrix Headers (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_edit_matrix_headers.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_edit_matrix_headers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eb37333af1b20ee76b4273e350c3ae0d041587f930df733e39576a9123dbff3d
description: For the managed package runtime, you can change the names and data types of the column headers in a calculation matrix.
products:
  - Omnistudio
release: "264"
---
# Edit Matrix Headers (Managed Package)

For the managed package runtime, you can change the names and data types of the column headers in a calculation matrix.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. Click **Edit Headers**.
2. Change names and fields in any header.
    
    - **Name** is the column header name.
    - **Header Type** defines the column mapping. Select **Input** if the column gets data for the calculation. Select **Output** if the column returns data from the calculation.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
        
        Note
        
        You can't use a split-limit attribute as an Output in a calculation matrix.
    - **Data Type** specifies the type of data stored in the column:
        
        - **Text**
        - **Number**
        - **Currency**
        - **Percent**
        - **Boolean**
        - **Number Range**
        - **Text Range**
        
        ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_important.png)
        
        Important
        
        Do not change the **Data Type** of an existing header unless you have no other choice. When you change the **Data Type**, the data in the column can be corrupted.
        
        If the data becomes corrupted, reimport the CSV file to overwrite the corrupted data.
    - **Matrix Display Order** defines the column number (sequence).
3. To delete a column, including its data, from the matrix, click **Remove Column** at the bottom of the column header.
4. To add a header, click **Add Header**.
    
    Fill out the header as described in step 2.
5. Click **Save Data**.