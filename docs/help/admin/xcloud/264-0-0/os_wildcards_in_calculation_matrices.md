---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 177530697d589e5637207676be496d9f865aff897c416f815eecfe3fbb67c3b0
title: Wildcards in Calculation Matrices (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_wildcards_in_calculation_matrices.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_wildcards_in_calculation_matrices.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0167a95a679f2bc0a00215a9b668dc70ec0f2911556689d5296b903279fc5b3d
description: For the managed package runtime, starting in Winter '20, you can make it possible for calculation procedures and other Vlocity features that call calculation matrices to use a wildcard in place of a value for one column.
products:
  - Omnistudio
release: "264"
---
# Wildcards in Calculation Matrices (Managed Package)

For the managed package runtime, starting in Winter '20, you can make it possible for calculation procedures and other Vlocity features that call calculation matrices to use a wildcard in place of a value for one column.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

For example, you've got a calculation matrix that contains insurance ratings for thirty of these states in the United States. Because you don't have separate ratings for the other twenty states but you want your calculation procedure to find a value for those states, you make the State column into a wildcard-enabled column.

You set up your wildcard column when you first create your calculation matrix. So you need to know the exact name of the column and the value of the wildcard.

For the State example, the column name and value can be:

- **Wildcard Column**: state
- **Wildcard Value**: ALL

Wildcard columns work in standard, grouped, and row-versioned calculation matrices.