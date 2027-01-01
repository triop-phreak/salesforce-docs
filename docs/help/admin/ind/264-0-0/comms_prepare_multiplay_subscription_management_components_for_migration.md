---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b953c8ba61ce80b0cf51ed2075d6e38027e394ebbcf5bb0ee38629c17d1b53bb
title: Prepare Multiplay Subscription Management Components for Migration (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_prepare_multiplay_subscription_management_components_for_migration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_prepare_multiplay_subscription_management_components_for_migration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 897523314b99a46b04ec106fddadc42e4077b63b1d031c237b45c575e7d7ba07
description: Copy the YAML files that contain components of Multiplay Subscription Management and load these components in IDX Workbench.
products:
  - Communications
release: "264"
---
# Prepare Multiplay Subscription Management Components for Migration (Managed Package)

Copy the YAML files that contain components of Multiplay Subscription Management and load these components in IDX Workbench.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

1. Navigate to the MSM\_Omni\_datapacks folder in your system. Copy the .vlocity folder and paste it in the MSM\_Content IDX repository folder. The .vlocity folder contains all the YAML files.
2. Configure IDX Workbench.
    1. Create a folder in your system named MSM\_Content. If you already have the MSM\_Content folder in your system, skip to the next step.
    2. Open your MSM\_Content folder. Display hidden files:
        
        - On a Mac system, press Command + Shift + ..
        - On a Windows system, click **View** and select **Hidden Files**.
        - A .vlocity folder appears inside the repository folder.
    3. Open the IDX Workbench app, and click the ![Pencil icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/msm_edit_pencil_icon.png) icon.
    4. In the Configure Workspace window, for Repository, click the drop-down arrow and then select **New Repository**.
    5. In the New Repository window, click **Choose**, and select your MSM\_Content folder. The Name field is automatically set to the folder name, but you can modify it.
        
        ![The New Repository window](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/msm_prepare_components_new_repo.png)
    6. Save your changes.
    7. Select your MSM\_Content repository as the source, and select the org where you are deploying the datapacks as the target.
        
        If the Salesforce org isn’t available, reconnect it by selecting **New Environment** and logging in.
    8. Under the Project dropdown menu, you can now see all the YAML files listed. You can select any of the YAML file and click **Save** to load the components.
    9. You’re now ready to perform the migration.

See Also:

[IDX Workbench Alpha](http://vlocity.s3-website-us-east-1.amazonaws.com/electron/index-alpha.html)

[Install IDX Workbench](https://help.salesforce.com/s/articleView?id=xcloud.os_install_idx_workbench.htm&type=5&language=en_US)