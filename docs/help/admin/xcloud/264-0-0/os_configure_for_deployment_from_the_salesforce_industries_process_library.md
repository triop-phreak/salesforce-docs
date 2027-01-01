---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0d6a38d80707628f9481626cd01019ba35caa673c1536dd912261b96512a2aae
title: Configure for Deployment from the Salesforce Industries Process Library (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_configure_for_deployment_from_the_salesforce_industries_process_library.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_configure_for_deployment_from_the_salesforce_industries_process_library.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4865556593912d5bca5956dbab69cfcc80496a49daaf005c5e519ba31837e2ba
description: For the managed package runtime, you can deploy DataPacks from the Salesforce Industries Process Library to a Vlocity org.
products:
  - Omnistudio
release: "264"
---
# Configure for Deployment from the Salesforce Industries Process Library (Managed Package)

For the managed package runtime, you can deploy DataPacks from the Salesforce Industries Process Library to a Vlocity org.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

To create a project using the Salesforce Industries Process Library as its Source:

1. Open IDX Workbench. If no projects exist, the Configure Workspace dialog appears.
    
    If other projects exist and you want to create a new project, click the Edit icon on the main IDX Workbench screen to open the Configure Workspace dialog.
2. Select **Vlocity Process Library** from the Repository drop-down list.
3. Click **Login with different username**.
4. Click **Continue** to open the Vlocity Process Library in a browser tab.
5. In the browser tab, log into the Vlocity Process Library using your Vlocity Success Community username and password.
6. If you see the Allow Access? window, click **Allow**.
7. After successful login, return to IDX Workbench and click the Refresh button under **Vlocity Process Listing**.
8. From the Process Listing drop-down list, select the desired listing.
9. From the Target drop-down list, select a previously configured org or **New Environment**.
    
    For a new org, follow steps 5 through 8 in [Configure for Deployment Between Orgs (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_configure_for_deployment_between_orgs.htm&release=264.0.0&type=5 "For the managed package runtime, you must configure a source org and a target org. Both orgs should have the same Omnistudio runtime.").
10. Click **Save**.