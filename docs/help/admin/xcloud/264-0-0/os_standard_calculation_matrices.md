---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a34946023b8ee1e8ed68ec3e4b3fad0eff20e432b86aebcc341e92eb78ea1103
title: Standard Calculation Matrices (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_standard_calculation_matrices.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_standard_calculation_matrices.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7e73c4573d7b020eaead951616116de88224963124a046393d947bbd8debd151
description: For the managed package runtime, all calculation matrices have the characteristics that standard calculation matrices have. Other types have characteristics that standard calculation matrices lack. All calculation matrices have input columns, output columns, and versions.
products:
  - Omnistudio
release: "264"
---
# Standard Calculation Matrices (Managed Package)

For the managed package runtime, all calculation matrices have the characteristics that standard calculation matrices have. Other types have characteristics that standard calculation matrices lack. All calculation matrices have input columns, output columns, and versions.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

A calculation matrix is a Vlocity rating table that is structured and stored as follows:

- One input column or a set of input columns
    
    - Input column header names must match inputs, such as attributes and remote options
    - Each input or set of inputs must be unique
    - Vlocity stores all input column header names and all input data in one JSON
- One output column or a set of output columns
    
    - Outputs and sets of outputs don't need to be unique
    - Vlocity stores all output column header names and all output data in one JSON

![The input column is carValue. The three output columns are carSymbol, carValueCCD, and carValueCOLL.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/calcmatrix_withjsoncallouts.jpg)

You can have multiple versions of the same calculation matrix enabled at the same time. Vlocity uses the start date/time, end date/time, and priority (highest number is highest priority, so 2 is higher priority than 1) to determine which version of the matrix to use.

If the start date/time of one version of a calculation matrix overlaps the end date/time of another calculation matrix, you can set priorities on them to enable Vlocity to determine which one to use. If a call to a calculation matrix specifies an effective date, Vlocity uses that date to find the correct matrix. If a date isn't specified, Vlocity uses today as the effective date.

The call to the calculation matrix finds the right hash, matches the input, unpacks the output JSON, finds the correct output, and returns it.