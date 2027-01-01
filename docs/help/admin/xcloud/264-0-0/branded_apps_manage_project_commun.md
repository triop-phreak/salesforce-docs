---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f0e00c3db95014e19e0bd231810303f92626cba2a4db1efdbaa2720028142322
title: Archive or Rename Mobile Publisher Projects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_manage_project_commun.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_manage_project_commun.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e1a9a7e3bbacd012c491b176a739c29b8ab20ad39cab170e3542976de1beffb9
description: Keep your project list organized by renaming projects or archiving ones that are no longer in active use.
products:
  - Experiences
  - Mobile App
  - Cross Cloud
release: "264"
---
# Archive or Rename Mobile Publisher Projects

Keep your project list organized by renaming projects or archiving ones that are no longer in active use.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: Lightning Experience</td></tr></tbody><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: production only (not sandbox)</td></tr></tbody><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

You can rename existing projects to better reflect their purpose, or archive projects that are no longer in active use. Archiving keeps your workspace focused on current priorities without permanently losing project configurations.

1. From Setup, enter Mobile Publisher in the Quick Find box, then select **Mobile Publisher**.
2. On the mobile app project list, locate the project you want to manage and click the arrow next to it.
3. To rename the project, select **Rename**.
    1. Enter a new name in the project name field.
    2. Save your changes.
        
        You see the updated name immediately across your dashboard.
4. To archive the project, select **Archive**.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_important.png)
    
    Important When you archive a project:
    
    - Salesforce no longer builds new versions of the app.
    - Older versions that were published before archiving remain available on the App Store and Google Play Store.
    - To remove the app from the app stores, you must manually unpublish it from the App Store and Google Play Store. Until removed, the app remains available for download.
    - The project is removed from your primary list of active apps while preserving its configurations.
    - You can't unarchive the project, but you can still access the configuration to manually copy settings to a new project.
    
    1. In the confirmation prompt, confirm that you want to archive the project.
        
        The project is now archived and no longer appears in your active project list.