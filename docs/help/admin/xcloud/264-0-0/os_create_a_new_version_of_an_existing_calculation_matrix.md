---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f18749958484d15dd4e8e823228472ce24b05964725e89ae1d338a99ed1da7b2
title: Create a New Version of an Existing Calculation Matrix (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_create_a_new_version_of_an_existing_calculation_matrix.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_new_version_of_an_existing_calculation_matrix.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c7c3b803f6b12989a823d6d92edf9ba5dd1d530fb8ec872d81f138723e6333ac
description: For the managed package runtime, it's a lot quicker to clone an existing version of a calculation matrix than it is to create a new matrix from scratch. Cloning copies all the headers and data.
products:
  - Omnistudio
release: "264"
---
# Create a New Version of an Existing Calculation Matrix (Managed Package)

For the managed package runtime, it's a lot quicker to clone an existing version of a calculation matrix than it is to create a new matrix from scratch. Cloning copies all the headers and data.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. From the Calculation Matrix list page, click the name of the matrix. Then click the version of the matrix you want to clone.
2. Click the down-arrow at the top right of the calculation matrix detail page and choose **Create New Version**.
    
    Vlocity opens the new version of the calculation matrix. It includes the following:
    
    - A unique name composed of matrixName vX where X is the new version number
    - A new version number
    - The same start date as the previous version
    - The same end date (or lack of end date) as the previous version
    - All the same data as the previous version
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
        
        Note
        
        If you create a new version of the matrix with over 1,499 rows, only the row headers are copied into the new version. You must re-upload the data into the new version. If there are fewer than 1,499 rows, all data is copied into the new version.
    
    The new version does not include a Priority number, and is not enabled.
3. To update the headers and data in the matrix, upload a CSV file or review and edit the Calculation Matrix.
4. Set new **Start Date/Time** and **End Date/Time** for the new matrix.
    
    1. When you enter a Start Date/Time for the new version of the matrix, set it to the date/time when the previous version ends.
        
        Or
        
        Set a Start Date/Time before the End Date/Time of the previous version and set **Priority** numbers for both matrices so Vlocity can choose the correct matrix when it's called.
    2. Enable the new matrix when it's ready, even if the Start Date/Time is in the future. Vlocity won't use the new enabled matrix until the Start Date/Time is reached.
5. Enter a **Priority** number.
    
    When Vlocity finds more than one enabled calculation matrix that matches the call being handled, it chooses the calculation matrix with the highest priority. For example, if two enabled calculation matrices have **Priority** set to 1 and 2, Vlocity uses the calculation matrix that's set to **Priority** 2.
6. If your organization has an approval process set up for calculation matrices, click **Submit for Approval**.
7. After the calculation matrix is approved, or if your organization doesn't approvals and you're ready to use this calculation matrix, enable the calculation matrix.
    
    Click the pencil icon to the right of the Enabled checkbox.
    
    Select **Enabled**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
    
    Note
    
    You can't directly disable an enabled calculation matrix, and you can't edit headers or data on an enabled calculation. Be sure before you click **Enabled**!
    
    If you need to modify or replace an enabled calculation matrix, you can create and enable a new version of the calculation matrix, and assign it a higher priority number than the old matrix.