---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8831ef0a58e6cdc11b182f5ca971fb74216eb00ae27936c6da47cc34b6476ddd
title: "Fix the DataPack Import or Export Error: No Configuration Found (Managed Package)"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_fix_the_datapack_import_export_error_no_configuration_found.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_fix_the_datapack_import_export_error_no_configuration_found.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a28eb3cbd3abd7c6353776c91eeebb8cbeaa21c89c4287415e52c5924fa9fadc
description: For the managed package runtime, if you see the error message No Configuration Found while trying to import or export a DataPack, the issue is most likely with the configuration of the Salesforce org. This error often occurs in developer sandboxes that are missing some of the configuration files owing to a recent refresh or an install or upgrade that has missed a post-install or post-upgrade step. You can fix this error with code in Anonymous Apex.
products:
  - Omnistudio
release: "264"
---
# Fix the DataPack Import or Export Error: No Configuration Found (Managed Package)

For the managed package runtime, if you see the error message No Configuration Found while trying to import or export a DataPack, the issue is most likely with the configuration of the Salesforce org. This error often occurs in developer sandboxes that are missing some of the configuration files owing to a recent refresh or an install or upgrade that has missed a post-install or post-upgrade step. You can fix this error with code in Anonymous Apex.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. Go to the Developer Console.
    1. In Lightning Experience, click the gear icon and select **Developer Console** from the menu.
    2. In Salesforce Classic, click the user menu and select **Developer Console** from the menu.
2. Select **Debug** | **Open Execute Anonymous Window**.
3. Paste the following code into the Enter Apex Code window: `namespace.CorePostInstallClass.runDev2ProdInserts();`
    1. If you’re using Contract Life Cycle Management, add `namespace.CmPostInstallClass.cmRunDev2ProdInserts();`.
    2. If you’re using Order Management, add `namespace.XOMCreateDPMappings.createDPMappings();`
4. For the namespace placeholder in the code above, substitute one of the following:
    1. `vlocity_cmt` for ​Salesforce Industries Communications, Media, and Energy
    2. `vlocity_ins` for Vlocity Insurance
    3. `vlocity_ps` for Vlocity Government
5. Click **Execute**.