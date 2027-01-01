---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fff8a4e310be4b3e3893a6dcce22dd4bf02ca580cbecaa5c330ee3fe91d18564
title: Populate the Rest of the Matrices in the Group (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_populate_the_rest_of_the_matrices_in_the_group.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_populate_the_rest_of_the_matrices_in_the_group.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fb1e3f399e5ed13eb8bb9980e85a5c5b832bc4130d1edea85e0fa42a2329b7cc
description: For the managed package runtime, after you've created the first matrix in a group, you can create as many other group members as you need.
products:
  - Omnistudio
release: "264"
---
# Populate the Rest of the Matrices in the Group (Managed Package)

For the managed package runtime, after you've created the first matrix in a group, you can create as many other group members as you need.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_tip.png)

Tip

We call matrix group members Versions.

To add a new member (version) matrix:

1. On the Calculation Matrix group page, click the **Related** tab.
2. Next to Vlocity Calculation Matrix Versions, click **New**.
3. Enter a Name for this matrix.
4. (Optional) If you plan to use a wildcard column, enter the following:
    
    - **Wildcard Column**: The name of the column that can have a wildcard entered as a user value.
    - **Wildcard Value**: The value a user can enter that's the wildcard.
    
    Be sure to add the Wildcard Value to its column in the CSV file.
5. Change the **Version Number** to a number different from all the other Version Numbers of the existing matrices in this group.
6. Add any of the following optional information:
    
    - **Start Date / Time**
        
        Defaults to the date and time you create this member matrix.
    - **End Date / Time**
        
        Defaults to no value.
    - **Group Key Value**
        
        Enter a value for the Group Key you entered when you created this group.
    - **Sub Group Key Value**
        
        Enter a value for the Sub Group Key if you're using Sub Groups.
    - **Priority**
        
        This one's important if you plan to eventually have more than one version of each member matrix in this group. For example, if you have two member matrices that have overlapping Start Dates and End Dates, set a Priority so Vlocity knows which member matrix to use when called.
7. Click **Save**.