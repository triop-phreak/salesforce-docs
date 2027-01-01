---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b526168cb6dcfc598bcba2cf95d8bc19b317960aee98650977b5730c24a1a70f
title: Upgrade Your Package
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_task_upgrade_your_package.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_task_upgrade_your_package.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b5345240178ef487f92492a70edec2109533e97dc35727fc1b860bf59e0bd2ea
description: Sometimes features aren't set up properly while upgrading the package. Manually perform these steps to ensure that all settings are correctly aligned.
products:
  - Consumer Goods
release: "264"
---
# Upgrade Your Package

Sometimes features aren't set up properly while upgrading the package. Manually perform these steps to ensure that all settings are correctly aligned.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
            </td>

          </tr>
        </tbody>
      </table>

To install the upgrade package, ensure that your system has 10 MB of free space available on Static Resources. Download the upgrade package from

[https://sf-industries.my.salesforce-sites.com/cgcloud](https://sf-industries.my.salesforce-sites.com/cgcloud).

1. To suspend continuous data sync for objects, change the syncing process from the backend to off-platform.
    
    When continuous sync is on, an instance of the class named ScheduleSFDataSync is scheduled by Salesforce, which makes it impossible to update a Scheduled Class during an upgrade.
2. From the App Launcher, find and open **SF Data Sync**.
    
    The syncing process is suspended by default.
3. Click **Stop Continuous Sync**.
4. Open the installation link, and then provide the credentials of the target Salesforce org.
    
    The setup process shows a message that this is an upgrade.
5. Map the profiles as described in Managed Package Installation, and then click **Upgrade**.
    
    To align with Salesforce best practices for securing data, as part of Winter '25, field- and object-level security is enforced when you save TPM promotions. So, if you're modifying any field or object during promotion planning, make sure that you have the create or edit permissions for objects and fields.

After you upgrade the Consumer Goods managed package. import additional metadata to ensure that you’ve the relevant metadata to run Trade Promotion Management. See [Import Additional Metadata](https://help.salesforce.com/s/articleView?id=ind.tpm_task_deploying_adtnl_metadata_workbench.htm&type=5&language=en_US).