---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 289293eb804eb74f350466f2f874b1dd41c1b2a76e95c1142ac23cff30c5bbe0
title: Create a Policy in Policy Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/create_policy.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.create_policy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9effd353579c4b69b4ab0b6e0237e4fe08d51c221f902eaa6753a7a3fc0b673a
description: Learn how to create a policy in Policy Center.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Create a Policy in Policy Center

Learn how to create a policy in Policy Center.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

To create a policy, make sure that you have access to Policy Center by assigning the View All Policy Center Policies and Modify All Policy Center Policies permissions to your users. You can assign user permissions via [permission sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_overview.htm&type=5&language=en_US) or [custom profiles](https://help.salesforce.com/s/articleView?id=platform.users_profiles_cloning.htm&type=5&language=en_US).

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-data_protection_and_privacy-264-0-0-production-enus/c4d0002c-0360-4ae7-9bcd-cb52133a029e/images/icon_important.png)

Important If you deploy the Standard System Administrator profile from a Winter '25 source org to a Spring '25 org, you might encounter a metadata deployment error. This error occurs because of a change to the default status of the "Modify All Policy Center Policies" and "View All Policy Center Policies" user permissions. To avoid this error, exclude the Standard System Administrator profile from your deployment package.

1. From the App Launcher, find and select **Policy Center**.
2. Click **Create a Policy**. Or click the **Policies** tab, and then **Create**.
3. Select a policy type, and then click **Next**. The available policy types reflect the features enabled for your org.

![Select a policy type to continue.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-data_protection_and_privacy-264-0-0-production-enus/c4d0002c-0360-4ae7-9bcd-cb52133a029e/data_protection_and_privacy/images/policy_center_new.png)

- To create a Data Security policy with Data 360, see [About Salesforce Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud.htm&type=5&language=en_US).
- To create a Data Detect policy with Data Detect, see [Create a Data Detect Policy](https://help.salesforce.com/s/articleView?id=xcloud.einstein_data_detect_policy.htm&type=5&language=en_US).
- To create a Data Management policy with Privacy Center, see [Create a Data Management Policy](https://help.salesforce.com/s/articleView?id=xcloud.data_management_create.htm&type=5&language=en_US).
- To create a Data Mask policy with Salesforce Data Mask, see [Create or Edit a Data Mask Configuration](https://help.salesforce.com/s/articleView?id=platform.data_mask_create_masking_config.htm&type=5&language=en_US).
- To create a Data Backup policy with Salesforce Backup, see [Back Up Data with Salesforce Backup](https://help.salesforce.com/s/articleView?id=xcloud.backup_restore_create_policy.htm&type=5&language=en_US).
- To create a Data Archive policy with Salesforce Archive, see [How to Configure Archive Policies](https://help.salesforce.com/s/articleView?id=xcloud.archive_configure_policy.htm&type=5&language=en_US).

From the Policies tab, you can see the name and status of your policies. Click the name of a policy to edit, publish, activate, deactivate, and immediately run your policy.