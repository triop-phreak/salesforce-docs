---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4881670a1cfc128c4f9b93122da375611e3a1d10a634967559ee7922eb4220ce
title: Configure a Project Object (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_configure_a_project_object.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_configure_a_project_object.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2ae5d1c53ce989677c55d9b1a130151e352057c7b60a99d5d7cdb93bd439e156
description: For the managed package runtime, after creating a Project object, configure the object.
products:
  - Omnistudio
release: "264"
---
# Configure a Project Object (Managed Package)

For the managed package runtime, after creating a Project object, configure the object.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. Configure the Source and Target. See steps 1 through 9 of [Configure for Deployment Between Orgs (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_configure_for_deployment_between_orgs.htm&release=264.0.0&type=5 "For the managed package runtime, you must configure a source org and a target org. Both orgs should have the same Omnistudio runtime.").
2. From the Project drop-down list, select **Load Projects from Source**.
    
    This retrieves active Project objects in the Source org that have a Status of Released.
3. When the Project objects finish loading, select a Project object.
4. To refresh comparison data whenever you save the workspace, make sure the **Force refresh of data from orgs** box is checked.
    
    !["Force refresh of data from orgs" checkbox and Save button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/forcerefresh.png)
5. Click **Save**.