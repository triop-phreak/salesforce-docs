---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 545d5929d6afbbd6e57c27b8522a4f1ad22befd8e641a82cf8178df75866defe
title: Install or Upgrade the Omnistudio Package
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_install_or_upgrade_the_omnistudio_package.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_install_or_upgrade_the_omnistudio_package.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c49be85e079a3419a48d0204130cd4b1e9fb5f8fc59e8cd0d12168fd230c6178
description: If your org uses the Omnistudio managed package, install or upgrade it in your Salesforce org. If your org isn’t automatically upgraded, use these procedures to upgrade Omnistudio.
products:
  - Omnistudio
release: "264"
---
# Install or Upgrade the Omnistudio Package

If your org uses the Omnistudio managed package, install or upgrade it in your Salesforce org. If your org isn’t automatically upgraded, use these procedures to upgrade Omnistudio.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_installation-264-0-0-production-enus/d5f1c58e-edc7-42c5-ab1f-5bf8b21f356e/images/icon_important.png)

Important

If you're new to Omnistudio, don't install a package. Use the Omnistudio standard designer and standard runtime, which require the Omnistudio permission set license and a permission set. See [Omnistudio Permission Sets](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_permission_sets_licenses_mp.htm&release=264.0.0&type=5 "Grant permissions to administrators to create and manage Omnistudio objects, such as Flexcards, Omniscripts, Integration Procedures, and Omnistudio Data Mappers. Grant consumers permission to view only Omniscript objects.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_installation-264-0-0-production-enus/d5f1c58e-edc7-42c5-ab1f-5bf8b21f356e/images/icon_note.png)

Note

Salesforce delivers new features three times per year (during the seasonal releases: Spring, Summer, and Winter) via automatic upgrades. After you install Omnistudio Spring ‘24, your org receives future upgrades automatically, both major and patch releases.

If your production and sandbox orgs are on Winter '24 when Spring '24 releases, those orgs automatically upgrade to Spring '24.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_installation-264-0-0-production-enus/d5f1c58e-edc7-42c5-ab1f-5bf8b21f356e/images/icon_important.png)

Important

Don't install the Insurance or CME managed package if the Omnistudio Foundation managed package is already installed. Having both packages installed results in duplicate components.

If your org already has the Omnistudio package installed and you want to install Insurance, Communications, Media, or Energy, contact Salesforce support.

1. If you're installing Omnistudio for the first time, complete the [Prepare to Install the Omnistudio Package](https://help.salesforce.com/s/articleView?id=xcloud.os_prepare_to_install_the_omnistudio_package.htm&release=264.0.0&type=5 "Before you can install an Omnistudio package into an org that doesn't already have an Omnistudio package, you must prepare your browser and your Salesforce org. If you're upgrading Omnistudio, you can skip this task.") task. If you're upgrading Omnistudio, skip this step.
2. Log off from all Salesforce orgs.
3. Contact Salesforce Customer Support to get the installation link for the Omnistudio managed package version that you need, and then open the link.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_installation-264-0-0-production-enus/d5f1c58e-edc7-42c5-ab1f-5bf8b21f356e/images/icon_tip.png)
    
    Tip
    
    To be extra cautious, do the upgrade in an incognito browser window.
4. Log in to the org you're installing Omnistudio into.
5. Select which users get Omnistudio access, then click **Install**.
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_installation-264-0-0-production-enus/d5f1c58e-edc7-42c5-ab1f-5bf8b21f356e/omnistudio_installation/images/installos.png)
    
    If you see a warning and a checkbox, check the box and then click **Install** or **Upgrade**.
6. On the Approve Third-Party Access window, make sure that both options are selected.
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_installation-264-0-0-production-enus/d5f1c58e-edc7-42c5-ab1f-5bf8b21f356e/omnistudio_installation/images/omniinstall3rdparty.png)
    
    Both websites are safe and trusted sites. Access to these sites is required for the Omnistudio managed package to install.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_installation-264-0-0-production-enus/d5f1c58e-edc7-42c5-ab1f-5bf8b21f356e/images/icon_note.png)
    
    Note
    
    If this window doesn't appear, these options are already selected.
7. Select **Yes, grant access to these third-party web sites**, then click **Continue**.
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_installation-264-0-0-production-enus/d5f1c58e-edc7-42c5-ab1f-5bf8b21f356e/omnistudio_installation/images/omniinstallinstalling.png)
    
    The managed package can take longer to install than the standard Salesforce timeout allows.
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_installation-264-0-0-production-enus/d5f1c58e-edc7-42c5-ab1f-5bf8b21f356e/omnistudio_installation/images/omniinstalllongtime.png)
8. Wait for the Install Successful email.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_installation-264-0-0-production-enus/d5f1c58e-edc7-42c5-ab1f-5bf8b21f356e/images/icon_important.png)
    
    Important
    
    It's safe to go to the Installed Packages page in Setup and refresh occasionally until the managed package appears. However, don't start installing the other packages until the managed package installation is complete.
    
    You can also go to the Deployment Status page in Setup to watch the installation progress. A gray circle turns green if the installation is successful or red if it fails.
9. After you receive the email, click **Done**. This action takes you to the Installed Packages page in Setup, where you can verify that the package is installed.
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_installation-264-0-0-production-enus/d5f1c58e-edc7-42c5-ab1f-5bf8b21f356e/omnistudio_installation/images/omniinstallpackage.png)

What’s next: Switch to the Salesforce standard data model and runtime. See [Disable the Managed Package Runtime and Deploy Custom Lightning Web Components](https://help.salesforce.com/s/articleView?id=xcloud.os_enable_standard_omnistudio_runtime.htm&release=264.0.0&type=5 "If you migrate from Omnistudio for Managed Packages to Omnistudio, disable the Managed Package Runtime setting. Before you disable this setting, ensure that all Flexcards and Omniscripts in use that are key to your business processes are supported in standard objects. If you add or edit an Omniscript or Flexcard after disabling this setting and use custom components to load these Omniscripts or Flexcards in Lightning App Builders and communities, the changes won’t be reflected unless you replace them with standard components. To update your existing Flexcards and Omniscripts in Lightning App Builders and communities without using the standard components, enable the Deploy Custom Lightning Web Components setting."). By default, Omnistudio uses the custom data model, and the Managed Package Runtime setting is enabled. For more information on Omnistudio, see [Omnistudio for Managed Packages](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_for_vlocity.htm&type=5&language=en_US) and [Omnistudio](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&type=5&language=en_US).

- **[Omnistudio Post Installation Tasks for Summer ‘23 and Later](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_post_installation_tasks_for_summer_23.htm&release=264.0.0&type=5)**  
    After you’ve installed the managed package, you must configure Remote Site Settings and assign Permission Sets to users.
- **[Omnistudio Post Installation Tasks for Spring ‘23](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_post_installation_tasks_for_spring_23.htm&release=264.0.0&type=5)**  
    After you’ve installed the managed package, you must configure Remote Site Settings and assign Permission Sets to users.
- **[Omnistudio Post Installation Tasks for Winter ‘23](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_post_installation_tasks_for_winter_23.htm&release=264.0.0&type=5)**  
    After you’ve installed the managed package, you must configure Remote Site Settings and assign Permission Sets to users.
- **[Omnistudio Post-Installation Tasks for Summer '22](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_post_installation_tasks_for_summer22_7809.htm&release=264.0.0&type=5)**  
    After you’ve installed the managed package, you must configure Remote Site Settings and assign Permission Sets to users.
- **[Omnistudio Post-Installation Tasks for Spring '22](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_post_installation_tasks_for_spring22_7838.htm&release=264.0.0&type=5)**  
    After you’ve installed the managed package, you must configure Remote Site Settings and assign Permission Sets to users.
- **[Omnistudio Post-Installation Tasks for Winter '22](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_post_installation_tasks_for_winter22_7867.htm&release=264.0.0&type=5)**  
    After you’ve installed the managed package, you must configure Remote Site Settings and assign Permission Sets to users.
- **[Omnistudio Post-Upgrade Tasks for Winter '22](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_post_upgrade_tasks_for_winter22_7888.htm&release=264.0.0&type=5)**  
    This release requires only two post-upgrade tasks: edit the profile and the permission set for Digital Experience users.
- **[Omnistudio Post-Installation Tasks for Summer '21](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_post_installation_tasks_for_summer21_7938.htm&release=264.0.0&type=5)**  
    After you’ve installed the managed package, you must configure Remote Site Settings and assign Permission Sets to users.
- **[Manually Update Remote Site Settings for Flexcards](https://help.salesforce.com/s/articleView?id=xcloud.os_manually_update_remote_site_settings_for_flexcards_43272.htm&release=264.0.0&type=5)**  
    Manually grant access to your org domains to enable LWC features such as Preview. When spinning a new org or new installation, the Tooling API calls necessary for LWC may fail if the Remote Site Setting page in your org does not include the URLs required. The required URLs are your org's lightning.force.com URL and the vf.force.com URL of the Visualforce page that contains the Flexcard Designer.