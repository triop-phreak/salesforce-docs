---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f3dbab02fa4af4073e44cf6a8db04e0eb7aab7c53382d83c5c5dca95fd7e03fd
title: Create a New Version of a Calculation Procedure (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_create_a_new_version_of_a_calculation_procedure.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_new_version_of_a_calculation_procedure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 595d6dd589b1a66a90bc875052f52aed633351b7a3964bfb918ba579940da18f
description: For the managed package runtime, it's much quicker to create a new version of an existing calculation procedure than it is to create a new version from scratch. When you create a new version, all the details, variables, constants, calculations, matrix lookups, and aggregation steps are cloned from the previous version.
products:
  - Omnistudio
release: "264"
---
# Create a New Version of a Calculation Procedure (Managed Package)

For the managed package runtime, it's much quicker to create a new version of an existing calculation procedure than it is to create a new version from scratch. When you create a new version, all the details, variables, constants, calculations, matrix lookups, and aggregation steps are cloned from the previous version.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. Open the version of the calculation procedure you want to clone, then click **Create New Version**. You may have to click the gray down-arrow at the top right of the window to find this link.
    
    The clone includes all the details, variables, constants, and calculation steps (calculations and matrix lookups) from the previous version. But the new version is not set to enabled.
2. To make changes to the calculation procedure details, click **Edit** at the top right.
    
    1. Change detail values such as the Start Date/Time and End Date/Time.
    2. Click **Save**.
3. To make changes to the variables and constants:
    
    1. Click into a variable or constant to change its data.
    2. To delete a variable or constant, click the trashcan icon to the right of the specific item.
    3. Click **Save Calculation Procedure**.
4. To make changes to calculations and matrix lookups:
    
    1. Click into either calculation field to delete, add, or change items and operators in it.
    2. Click into either matrix lookup field to change the matrix or the resulting variable.
    3. Click the trashcan icon to the right of any calculation or matrix lookup to delete it.
5. To make changes to aggregation steps:
    
    1. Click into either aggregation field to delete, add, or change items and operators in it.
    2. Click the trashcan icon to the right of any aggregation step to delete it.
6. Click **Save Calculation Procedure**.