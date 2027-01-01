---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3131b4ab022d8b9af2d6576d6c1cc8ba215c29ef612e98a8d18dd94771829ff9
title: Enable Platform Cache for Calculation Procedures and Matrices
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_enable_platform_cache_for_calculation_procedures_and_matrices.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_enable_platform_cache_for_calculation_procedures_and_matrices.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 931ddb1c216dc30db7a6bcafc8f7b8c1603352018570c60f8b1113a00d374b43
description: You can enable the platform cache so you can use
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Enable Platform Cache for Calculation Procedures and Matrices

You can enable the platform cache so you can use

Before You Begin

You must first [enable the platform cache for CPQPartition](https://help.salesforce.com/s/articleView?id=ind.comms_configuring_cpq_platform_cache.htm&release=264.0.0&type=5 "An org cache is necessary so you can use CPQ. Your org should have a platform cache named CPQPartition. If the CPQPartition does not exist, create a default partition and name it CPQPartition.") in your org. Allocate a minimum of 5 MB of cache space to Organization Level Cache.

To enable RatingCache for calculation procedures and matrices:

1. From **Setup**, in the **Quick Find** box, enter Custom Settings.
2. Click Custom Settings.
3. Click Manage next to **General Settings**.
4. Click New.
5. For Name, enter CalculationProcedureCachePartition.
6. For Value, enter CPQPartition.
7. Click Save.