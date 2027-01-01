---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cee8742ea86065f6224bc5920ae751ee775e4680a8ed2086c24355b15e8ed8c3
title: Choosing a Backup Region
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/backup_recover_choose_region.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.backup_recover_choose_region.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0ad9376ab5d67002ccaf5f57c7393a7a1551fe77b02c4986e60b195839fef189
description: When you set up Salesforce Backup & Recover Next, you select a region to store your backup data. The region determines the physical location of your backed-up data and can differ from your Salesforce org's region. After setup, you can't change your backup region.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Choosing a Backup Region

When you set up Salesforce Backup & Recover Next, you select a region to store your backup data. The region determines the physical location of your backed-up data and can differ from your Salesforce org's region. After setup, you can't change your backup region.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Backup &amp; Recover Data and Backup &amp; Recover Files add-on licenses</td></tr></tbody></table>

Choosing the right region helps you meet data residency requirements for your organization. Data residency is the physical or geographic location where data is stored. Your organization might have legal, regulatory, or compliance requirements that dictate where to store backup data.

Backup & Recover Next supports these regions for backup data storage.

 
| Region | Instance |
| --- | --- |
| GIA | us-gov-east-1 (Ohio) |
| AMER | us-east-1 (N. Virginia), us-west-2 (Oregon), ca-central-1 (Montreal) |
| APAC | ap-northeast-1 (Tokyo), ap-south-1 (Mumbai), ap-southeast-2 (Sydney) |
| EMEA | Eu-west-2 (London), eu-west-3 (Paris), eu-central-1 (Frankfurt) |

Your backup region can be different from your Salesforce org's region. For example, your org can be hosted in the United States while your backup data is stored in Japan. Select the region that meets your data residency requirements when you set up Salesforce Backup & Recover Next.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_important.png)

Important After you select a region during setup, you can't change it through the Salesforce Backup & Recover Next interface. If you must change your backup region, contact Salesforce Support. All data backed up in your original region is permanently lost when you change regions. Your backup history and previously backed-up data can't be accessed or transferred to the new region.

- **[Select Your Storage Region](https://help.salesforce.com/s/articleView?id=xcloud.backup_recover_select_region.htm&release=264.0.0&type=5)**  
    Before you start backing up data, select the region where Backup & Recover Next stores backup data. Selecting a region helps your organization meet data residency requirements and align backup placement with disaster recovery plans.