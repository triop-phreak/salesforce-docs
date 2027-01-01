---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cb9cde334fc057978dfbe8e8eaf8176b067580eb262b77d77adb537d9b569bca
title: Workflow for Creating a Grouped Calculation Matrix (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_workflow_for_creating_a_grouped_calculation_matrix.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_workflow_for_creating_a_grouped_calculation_matrix.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 93a4130a467564338d02ad63e0b690f886ab4f9a8a3e457465e8f0f408623477
description: For the managed package runtime, you can create a calculation matrix that's part of a group of matrices. You create grouped calculation matrices so that a calculation procedure (or another calling process) can search all the matrices using only one SOQL query. This speeds up Vlocity processing and frees up SOQL queries for other purposes.
products:
  - Omnistudio
release: "264"
---
# Workflow for Creating a Grouped Calculation Matrix (Managed Package)

For the managed package runtime, you can create a calculation matrix that's part of a group of matrices. You create grouped calculation matrices so that a calculation procedure (or another calling process) can search all the matrices using only one SOQL query. This speeds up Vlocity processing and frees up SOQL queries for other purposes.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Versions in a grouped matrix can have different effective dates.

To create a grouped calculation matrix:

1. Make sure your groups of matrices can follow all these rules:
    
    - Identical input and output column headers
    - Contain at least one and maximum two common input dimensions
    - Input variable ranges must all be the same
    - The Group Key and Sub Group Key cannot be range inputs
        
        The Group Value and Sub Group Value are usually text inputs, such as a jurisdiction code or a product code.
2. [Create a Grouped Calculation Matrix (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_grouped_calculation_matrix.htm&release=264.0.0&type=5 "For the managed package runtime, created grouped calculation matrices can be a bit tricky. Hang in there!").
3. [Populate the Rest of the Matrices in the Group (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_populate_the_rest_of_the_matrices_in_the_group.htm&release=264.0.0&type=5 "For the managed package runtime, after you've created the first matrix in a group, you can create as many other group members as you need.").

- **[Create a Grouped Calculation Matrix (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_grouped_calculation_matrix.htm&release=264.0.0&type=5)**  
    For the managed package runtime, created grouped calculation matrices can be a bit tricky. Hang in there!
- **[Populate the Rest of the Matrices in the Group (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_populate_the_rest_of_the_matrices_in_the_group.htm&release=264.0.0&type=5)**  
    For the managed package runtime, after you've created the first matrix in a group, you can create as many other group members as you need.