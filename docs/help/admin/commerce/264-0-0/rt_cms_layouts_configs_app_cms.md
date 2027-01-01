---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0231848580b227cc3ec6e6b61e73dab06c588871ae57673b5bf77e6dad15536d
title: Configure CMS to use App Config Segmentation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_layouts_configs_app_cms.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_configs_app_cms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a59475c4cfe0489071ad4ceb02ec26dbb4764f59f431fa55b3b4b70de84a1e65
description: Customize Point of Sale app configurations for different user groups to enhance personalization and control. Toggling settings in CMS allows you to disable defaults and enable layout groups, ensuring a tailored experience. iOS users can select from a variety of native, license-free fonts by typing the name directly. Set and edit segmentation preferences to refine the user experience at associate and manager levels.
products:
  - Commerce
release: "264"
---
# Configure CMS to use App Config Segmentation

Customize Point of Sale app configurations for different user groups to enhance personalization and control. Toggling settings in CMS allows you to disable defaults and enable layout groups, ensuring a tailored experience. iOS users can select from a variety of native, license-free fonts by typing the name directly. Set and edit segmentation preferences to refine the user experience at associate and manager levels.

## Enable App Config Segmentation

Enable Point of Sale App Config Segmentation to customize app configurations for different user groups, enhancing personalization and control. By toggling specific settings in the CMS, you can disable role-level or associate-level defaults and enable layout groups, ensuring a more tailored user experience.

1. In CMS, go to **Store Management** | **Store Settings** | **System**.
2. Expand Rollout.
3. Toggle on **Use App Config Segments** (useAppConfigSegments).
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)
    
    Important Enabling this flag will disable selection of a role-level or associate-level default app config.
4. Go to **Store Management** | **Store Settings** | **Personalization**.
5. Expand Advanced.
6. Toggle on **Enable Layout Groups** (layout.groups.enabled).

## Create App Config Segmentation

Create a Point of Sale app configuration in CMS to customize your app's look and feel with logos, fonts, and other settings. iOS users can use a variety of native, license-free fonts by typing the name directly.

1. In CMS, go to **Apps**.
2. Click **+** to create an app configuration.
3. Select the app config type and click **Next**.
4. On the App Config Details screen, set the logo, fonts, and other related settings to customize the app's look and feel.![A screenshot shows the App Config Details screen, complete with typical configuration data.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_configs_app_cms_create.png)
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_tip.png)
    
    Tip iOS supports [many fonts](http://iosfonts.com/) natively. You can type in a font name even if it doesn't appear in the dropdown list. These are license-free fonts available for use.
5. Click **Next** when done. You are directed to the App Config Segment Preferences screen.

## Set App Config Segment Preferences

Set segmentation preferences for Point of Sale app configs to tailor the user experience. If Modern POS is selected as the app config type, set preferences at the associate and manager levels.

1. Enable **Is Default** to set this app config as the default before associate login. Default app configs are marked with a blue Default label underneath them.
    
    If this is the first app config, the flag will be enabled by default and noneditable as long as there’s only one app config.
2. Select the device type for Device Type Segmentation (iPhone, iPad, or both).
3. For Personnel Segmentation, select the personnel type:
    1. Role: Multiselect dropdown to specify applicable roles
    2. Store Associate: Multiselect dropdown to specify applicable users
    3. All: This app config will be available to all personnel
4. For Location Segmentation, select the location type:
    1. Store Group: Enter the store group ID
    2. Store: Select the store ID
    3. All: This app config will be available to all locations

![A screenshot of the App Config Segment Preferences screen shows typical segmentation preferences.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_configs_app_cms_set.png)

## Edit App Config Segmentation Preference

Easily modify Point of Sale app config segment preferences by accessing the Apps section in CMS.

1. In CMS, go to **Apps**.
2. Next to the ‌app config, select the pencil.
3. Edit the preferences.![A screenshot shows the App Config Segment Preferences dialog with typical settings.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_configs_app_cms_edit.png)