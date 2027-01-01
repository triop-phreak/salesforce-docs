---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d4a820f0280b80f418ba557afa148c1d033daa6e4eb8d2dbd72cef302eeb4251
title: Calculation Matrices (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_calculation_matrices.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_calculation_matrices.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 18421784d83aa232428d01d0c03bdf0de38c31f7e16b07acffd535d1794968fe
description: For the managed package runtime, calculation matrices are one of the key elements of a Vlocity rating engine. Vlocity uses calculation matrices to look up inputs, match them to outputs, and provide the outputs to calculation procedures.
products:
  - Omnistudio
release: "264"
---
# Calculation Matrices (Managed Package)

For the managed package runtime, calculation matrices are one of the key elements of a Vlocity rating engine. Vlocity uses calculation matrices to look up inputs, match them to outputs, and provide the outputs to calculation procedures.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

![Another component calls the matrix with input data. The matrix matches the input data to one of its rows. The output data in the matching row is returned to the calling component.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/calcmatrix_contextdiagram.png)

Vlocity offers three styles of calculation matrices you can use based on your business needs:

- [Standard Calculation Matrices (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_standard_calculation_matrices.htm&release=264.0.0&type=5 "For the managed package runtime, all calculation matrices have the characteristics that standard calculation matrices have. Other types have characteristics that standard calculation matrices lack. All calculation matrices have input columns, output columns, and versions.") — Has characteristics common to all calculation matrices, including input columns, output columns, and versions.
- [Grouped Calculation Matrices (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_grouped_calculation_matrices.htm&release=264.0.0&type=5 "For the managed package runtime, you can create groups of calculation matrices, and subgroups within each group.") — Allows grouping of matrix rows by a key such as geographic region or age.
- [Row-Versioned Calculation Matrices (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_row_versioned_calculation_matrices.htm&release=264.0.0&type=5 "For the managed package runtime, if you're wrangling large calculation matrices that can't be sectioned cleanly into groups and subgroups, you can create calculation matrices that are versioned by row.") — Allows versions to apply to specific rows rather than the entire matrix.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_important.png)

Important

You can't create calculation matrices that are both grouped and row-versioned.

It's more important than ever that you plan out your calculation matrix structure before you start creating your matrices in Vlocity. Once you choose the type of a calculation matrix, you can't change it.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_warning.png)

Warning

You can let people modify calculation matrices based on user profiles. In your Vlocity sandbox and development orgs, it may be useful to let several user profile groups modify calculation matrices.

But modifying calculation matrices in a production environment can have severe consequences on the rates you get for insurance products. We recommend that you limit the number of people who can modify production calculation matrices to only essential administrators.

- **[Standard Calculation Matrices (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_standard_calculation_matrices.htm&release=264.0.0&type=5)**  
    For the managed package runtime, all calculation matrices have the characteristics that standard calculation matrices have. Other types have characteristics that standard calculation matrices lack. All calculation matrices have input columns, output columns, and versions.
- **[Grouped Calculation Matrices (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_grouped_calculation_matrices.htm&release=264.0.0&type=5)**  
    For the managed package runtime, you can create groups of calculation matrices, and subgroups within each group.
- **[Row-Versioned Calculation Matrices (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_row_versioned_calculation_matrices.htm&release=264.0.0&type=5)**  
    For the managed package runtime, if you're wrangling large calculation matrices that can't be sectioned cleanly into groups and subgroups, you can create calculation matrices that are versioned by row.
- **[Ways to Create a Standard Calculation Matrix (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_ways_to_create_a_standard_calculation_matrix.htm&release=264.0.0&type=5)**  
    For the managed package runtime, a standard calculation matrix isn't part of a group, and doesn't have row versioning. You can create a standard calculation matrix in three different ways.
- **[Workflow for Creating a Grouped Calculation Matrix (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_workflow_for_creating_a_grouped_calculation_matrix.htm&release=264.0.0&type=5)**  
    For the managed package runtime, you can create a calculation matrix that's part of a group of matrices. You create grouped calculation matrices so that a calculation procedure (or another calling process) can search all the matrices using only one SOQL query. This speeds up Vlocity processing and frees up SOQL queries for other purposes.
- **[Workflow for Creating a Row Versioned Calculation Matrix (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_workflow_for_creating_a_row_versioned_calculation_matrix.htm&release=264.0.0&type=5)**  
    For the managed package runtime, creating the first version of a row-versioned calculation matrix follows most of the same steps as creating a standard calculation matrix. Then, as you need to make changes to these matrices, you can upload new individual rows. This creates new versions of the replaced rows with new start dates and end dates.
- **[Wildcards in Calculation Matrices (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_wildcards_in_calculation_matrices.htm&release=264.0.0&type=5)**  
    For the managed package runtime, starting in Winter '20, you can make it possible for calculation procedures and other Vlocity features that call calculation matrices to use a wildcard in place of a value for one column.
- **[Search in a Calculation Matrix (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_search_in_a_calculation_matrix.htm&release=264.0.0&type=5)**  
    For the managed package runtime, you can search for specific values in a calculation matrix that has many rows.
- **[Download Calculation Matrix Data to a CSV File (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_download_calculation_matrix_data_to_a_csv_file.htm&release=264.0.0&type=5)**  
    For the managed package runtime, you can download all or part of the data in a calculation matrix.
- **[Edit and Delete Matrix Data (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_edit_and_delete_matrix_data.htm&release=264.0.0&type=5)**  
    For the managed package runtime, you can edit and delete the data in a calculation matrix if you haven't enabled it yet.
- **[Edit Matrix Headers (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_edit_matrix_headers.htm&release=264.0.0&type=5)**  
    For the managed package runtime, you can change the names and data types of the column headers in a calculation matrix.
- **[Disable a Calculation Matrix (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_disable_a_calculation_matrix.htm&release=264.0.0&type=5)**  
    For the managed package runtime, to disable a calculation matrix, edit its **End Date/Time**.
- **[Ranges in Calculation Matrices (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_ranges_in_calculation_matrices.htm&release=264.0.0&type=5)**  
    For the managed package runtime, a range takes a number or text value and assigns it to groups that you've defined. You can use data numeric ranges in calculation matrices and by collating by alphabetic ranges For example, if age is a component of your pricing, you can use a numeric range to map the applicant's age to the correct age group.