---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 30884a13780dac6ee2d7a0131fcdbbda415790a67122721bc51a62922e2bed34
title: Deploy Objects from the Source to the Target (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_deploy_objects_from_the_source_to_the_target.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_deploy_objects_from_the_source_to_the_target.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 94c97962a9311edd637b9b954fe3408d45fff30c2d6a850f89a01f4784ed738b
description: For the managed package runtime, when you first create a project, the objects to be deployed still exist only in the source.
products:
  - Omnistudio
release: "264"
---
# Deploy Objects from the Source to the Target (Managed Package)

For the managed package runtime, when you first create a project, the objects to be deployed still exist only in the source.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Objects to be deployed are listed in the left panel on the main IDX Workbench screen. To deploy those objects to the target:

1. Select each object to be deployed.
2. Click **Actions > Migrate with Dependencies**.
3. Verify that deployment succeeded.
    
    When deployment is complete, the label Migrated appears next to successfully deployed objects.
    
    In addition, the Comparison and Migration tabs display information about the objects.