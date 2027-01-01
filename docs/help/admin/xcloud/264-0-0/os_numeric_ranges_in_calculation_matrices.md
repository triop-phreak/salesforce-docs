---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: baab561d0d9fe7ff6111034cc4eedb66944c4f8cef52aed511e91b17d3ce48db
title: Numeric Ranges in Calculation Matrices (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_numeric_ranges_in_calculation_matrices.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_numeric_ranges_in_calculation_matrices.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1070f05da348bc13c6901e1e6bb6fd45cebfad74fdfaf2662830fb61757eee12
description: For the managed package runtime, when you configure numeric ranges for a matrix, values below the lowest level that you configure are treated as the lowest value, and values above the highest value that you configure are treated as the highest value configured for the matrix.
products:
  - Omnistudio
release: "264"
---
# Numeric Ranges in Calculation Matrices (Managed Package)

For the managed package runtime, when you configure numeric ranges for a matrix, values below the lowest level that you configure are treated as the lowest value, and values above the highest value that you configure are treated as the highest value configured for the matrix.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

In the following example, the numeric range is defined in the Input column. The Age Range Band describes how values are treated: all values below 18 fall into the first band, values that are 18 or higher and below 25 fall into the second band, and so on. For example, for age 48, the matrix returns an Age Range Band of 6. For age 22, it returns an Age Range Band of 1.

![Numeric range](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/salesforce_activepricingmatrix.jpg)

When you have multiple inputs that include a range, define identical ranges for each variable value. For example:

![Range image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/matrix_range.png)