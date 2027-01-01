---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6f95b68c528bcf50d946e6150713d7e670191721ac477360766760636c90500e
title: Configurations to Show Tours on the Mobile App (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_reference_admin_tour_configurations_for_mobileapp.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_reference_admin_tour_configurations_for_mobileapp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 542d741d784774921a77574e4fdfd604748f96ed79143205bde457335d560097
description: Make a few configurations on the Consumer Goods Cloud desktop app as part of the initial setup for tours on the Consumer Goods offline mobile app.
products:
  - Consumer Goods
release: "264"
---
# Configurations to Show Tours on the Mobile App (Enhanced Model)

Make a few configurations on the Consumer Goods Cloud desktop app as part of the initial setup for tours on the Consumer Goods offline mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods Cloud is enabled</td></tr></tbody></table>

## Sync

The Consumer Goods Cloud mobile app syncs and downloads only the accounts and related objects that are related to a user's visits during the tour.

Make these configurations to ensure that tours are synced on the Consumer Goods Cloud offline mobile app.

- To add the DSD configuration as part of the Sync Configuration: 
    - Follow the steps in [Upload Direct Store Delivery (DSD) Static Resource Data](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_upload_dsd_data.htm&release=264.0.0&type=5 "When installing the Consumer Goods Cloud managed packages for the first time, use an Apex call to upload DSD-related data to Salesforce.") if you’re installing the Consumer Goods Cloud managed package from Summer ’24.
    - Follow the steps in [Upload Direct Store Delivery Static Resource Files](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_static_resources_upgrade_250.htm&type=5&language=en_US) if you’re upgrading the Consumer Goods Cloud managed package from Summer ’24.
- Assign the DSD sync configuration to a new or existing user profile with a driver persona.
- Assign the user profile to the tour driver with the CGCloud Tour Driver Or (CGCloud Retail Tour Driver and CGCloud Retail User) user permission set. You can assign the DSD sync configuration to a role or directly to a user.
- Install the latest version of Design Contracts and the latest mobile theme before data sync on the mobile app. See [Add Default Mobile Theme](https://help.salesforce.com/s/articleView?id=ind.retail_task_admin_add_default_theme_mobile_app.htm&release=264.0.0&type=5 "Apply the standard UI theme to your Consumer Goods offline mobile app.") for more details.
- Share tours and their related data, such as visits and orders, with default drivers using Salesforce's sharing mechanism to prevent losing access to them. This is only applicable when you change the sharing settings of tours to private.
- If you're using a managed package earlier than Consumer Goods Cloud managed package Winter ’26, create a Can\_Updt\_Tour\_Checks\_for\_Cmpl\_Tours custom system setting. This prevents any sync errors and enables updates to tour checks after a tour is completed or canceled.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)

Note When the driver tries to access a document of a tour whose data isn’t synced because the duration of creation is greater than  + or - 7 days from the current date, the mobile app shows a confirmation message to sync the data. If the driver chooses Yes, the data of the tour is synced using the DSD Named Fetch Trees.

## Set Up User

To set up a tour driver, make these configurations:

- Set up a tour driver user profile. See [Set up a Tour Driver Profile](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_setup_tour_driver.htm&release=264.0.0&type=5 "Consumer Goods Cloud Enhanced Model doesn't provide a separate user profile for tour drivers. Create a user profile or clone an existing Sales Rep user profile and assign the tour driver permission sets in case you haven’t done so during the installation.") in Retail Execution.
- Provide the tour driver access to the visits and the tour-related accounts:
    - Create account manager records for all accounts that are related to the visits of the driver’s tours.
    - Implement sharing for all accounts related to the visits of driver’s tours individually or use the `EffectiveAccountManagerSyncBatch` batch process to create account teams based on the account managers.
    - Implement sharing for all the visits that are related to the driver’s tours.