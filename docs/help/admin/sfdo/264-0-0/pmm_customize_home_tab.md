---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a9701abfc239140ebd1ce282709b2afe97f0f3395caec63f9ddf40565408049
title: Customize the Home Tab
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/pmm_customize_home_tab.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.pmm_customize_home_tab.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 12b310f3d4e72cee1ecd4f8f15ec1d57e404adb483df3c383bd75a7ae544d939
description: Customize your PMM home tab.
products:
  - Nonprofit
release: "264"
---
# Customize the Home Tab

Customize your PMM home tab.

- **[Customize the Recent Sessions Component](https://help.salesforce.com/s/articleView?id=sfdo.pmm_customize_home_tab.htm&release=264.0.0&type=5)**  
    The Recent Sessions section on the Home tab shows users all completed and pending Service Sessions from the current and previous week.

## Customize the Recent Sessions Component

The Recent Sessions section on the Home tab shows users all completed and pending Service Sessions from the current and previous week.

By default, the Service Sessions shown are those from the All list view on the Service Session tab, but users can select other list views.

You can change the Service Session fields that are shown on the Recent Sessions section of the Home tab.

1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-program_management_module-264-0-0-production-enus/8303ecd0-00bb-44c0-babf-eb2d1268c87b/resources-product/images/setup.png), then click **Setup**.
2. Click **Object Manager**.
3. Click **Service Session**.
4. Click **Field Sets**.
5. Click **RecentSessionsView**.
6. Drag fields to or from the palette and the In the Field Set box.
7. Click **Save**.

You can also configure additional list views that users can select from the Recent Sessions list.

1. From the App Launcher, find and select **Service Sessions**.
2. From ![List View Controls menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-program_management_module-264-0-0-production-enus/8303ecd0-00bb-44c0-babf-eb2d1268c87b/resources-product/images/list_view_controls_button.png), select **New**.
3. Give the list view a name. Salesforce populates the List API Name automatically.
4. Select **All users can see this list view** or **Share list view with groups of users**.
5. Click **Save**.
6. Edit the list view filters and save your changes.