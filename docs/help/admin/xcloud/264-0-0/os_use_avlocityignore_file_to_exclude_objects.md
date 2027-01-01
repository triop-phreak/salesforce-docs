---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ebe2f5ceb9924186117d3fb0ff9d0b3293e8f1ff3c361672e48e990b9fc4de8c
title: Use a .vlocityignore File to Exclude Objects (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_use_avlocityignore_file_to_exclude_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_use_avlocityignore_file_to_exclude_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 463aa5f318dd356f9fd7d488cc76b692a552d904ad5b214b79498e358454c1dc
description: For the managed package runtime, you can specify a list of object types and/or objects to ignore in all the projects that use the same repository.
products:
  - Omnistudio
release: "264"
---
# Use a .vlocityignore File to Exclude Objects (Managed Package)

For the managed package runtime, you can specify a list of object types and/or objects to ignore in all the projects that use the same repository.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

A .vlocityignore file follows all the rules for .gitignore files. For more information, see [Ignoring Files](https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository#_ignoring).

1. Place a file named .vlocityignore in the top level of your repository folder.
2. Open this file in a text editor.
3. Add the names of object types and/or objects to ignore, each on a separate line.
    
    For example, the following file ignores all CalculationMatrix objects except the one named Matrix1:
    
    ```
    CalculationMatrix
    !CalculationMatrix/Matrix1
    ```
4. Save the file.