---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d4868cf0ca489114429ca90ee3bbc4895a5ab72a2fe9a4a14d3c670104f3b25e
title: Create a Grouped Calculation Matrix (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_create_a_grouped_calculation_matrix.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_grouped_calculation_matrix.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 19668e0d8c626086e22f07d2fe4de6f30d8da8b59a2b42fc6cb81dd7efdd8fd4
description: For the managed package runtime, created grouped calculation matrices can be a bit tricky. Hang in there!
products:
  - Omnistudio
release: "264"
---
# Create a Grouped Calculation Matrix (Managed Package)

For the managed package runtime, created grouped calculation matrices can be a bit tricky. Hang in there!

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. On the **Vlocity Calculation Matrices** page, click **New**.
2. On the New Vlocity Calculation Matrices window, choose **Group**.
3. Enter a **Calculation Matrix Name**.
4. (Optional) If you plan to use a wildcard column, enter the following:
    
    - **Wildcard Column**: The name of the column that can have a wildcard entered as a user value.
    - **Wildcard Value**: The value a user can enter that's the wildcard.
    
    Be sure to add the Wildcard Value to its column in the CSV file.
5. Enter a Group Key. (Required)
    
    You'll only do this once per group.
6. Enter a Sub Group Key. (Optional)
    
    You'll do this only once per subgroup.
7. Click **Save**.
8. Click the name of the Matrix Version you just created.
9. Enter a **Group Value**.
10. If you're using subgroups, enter a **Sub Group Value**.
11. (Optional) You can add and change the following:
    
    - **Name**
        
        You can change the name of this matrix version to something more descriptive.
    - **Priority**
    - **Version Number**
    - **Start Date/Time**
    - **End Date/Time**
    
    After you've made your changes, click **Save**.
12. Still on the matrix version page, click **Upload CVS**. See [Upload a CSV File to Create a Calculation Matrix (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_upload_a_csv_file_to_create_a_calculation_matrix.htm&release=264.0.0&type=5 "For the managed package runtime, you can upload a CSV file to create a new calculation matrix. You can also upload a CSV file to an existing calculation matrix, such as a new version of an existing matrix, to update and add to the headers and data.").
    
    If you're creating this group of matrices by hand in Vlocity, click **Add Headers**.