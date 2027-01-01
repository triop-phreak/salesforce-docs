---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 682d383252fde2958f1210dbce1cb1d6d529d4c7949652b9ae77b125bf3f5d2a
title: Configure the Reports & Dashboards Package
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/npsp_config_reports_pkg.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.npsp_config_reports_pkg.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5995295bc43541de30d5e9aa8c9daced7dff832ea5c0c92c475cc5ade1eb9298
description: After you download the NPSP Reports package, configure it to meet your needs.
products:
  - Nonprofit
release: "264"
---
# Configure the Reports & Dashboards Package

After you download the NPSP Reports package, configure it to meet your needs.

- **[About the Reports & Dashboards Package](https://help.salesforce.com/s/articleView?id=sfdo.npsp_config_reports_pkg.htm&release=264.0.0&type=5)**  
    NPSP Reports contains community-contributed reports and dashboards covering donors and giving history, grants, memberships, campaign ROI, and more. This feature includes dozens of reports and several dashboards.
- **[Verify Reports and Dashboards Settings are Enabled](https://help.salesforce.com/s/articleView?id=sfdo.npsp_config_reports_pkg.htm&release=264.0.0&type=5)**  
    Enable the reports and dashboards setting in Setup if it's not already enabled.
- **[Verify Grant Record Type](https://help.salesforce.com/s/articleView?id=sfdo.npsp_config_reports_pkg.htm&release=264.0.0&type=5)**  
    In the NPSP reports package, the Grant record type is used in report filters. Make sure the record type you use for grants is named correctly.
- **[Install the Reports Package](https://help.salesforce.com/s/articleView?id=sfdo.npsp_config_reports_pkg.htm&release=264.0.0&type=5)**  
    Use the link to install the NPSP reports package.
- **[Hide Old NPSP Reports and Folders](https://help.salesforce.com/s/articleView?id=sfdo.npsp_config_reports_pkg.htm&release=264.0.0&type=5)**  
    If your org has the old NPSP report folders (NPSP 3.0 Donor Management Reports, NPSP 3.0 Grants Management Reports, NPSP 3.0 Membership Management Reports), we recommend that you phase them out by hiding the folders from your users.

## About the Reports & Dashboards Package

NPSP Reports contains community-contributed reports and dashboards covering donors and giving history, grants, memberships, campaign ROI, and more. This feature includes dozens of reports and several dashboards.

### Feature Release Information

This feature was released in NPSP version 3.90 (2/14/2017).

## Verify Reports and Dashboards Settings are Enabled

Enable the reports and dashboards setting in Setup if it's not already enabled.

1. Click ![Setup gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/resources-product/images/setup.png), then click **Setup**.
2. Enter Reports and Dashboards in the Quick Find box, then click **Reports and Dashboards Settings**.
3. Look for an Enable button. It is typically present in older orgs. If you see the button, click it. If you don't see the button, move to the next step.

## Verify Grant Record Type

In the NPSP reports package, the Grant record type is used in report filters. Make sure the record type you use for grants is named correctly.

1. From Setup, click the **Object Manager** tab.
2. In the list of objects, click **Opportunity**.
3. Click **Record Types**.
4. Verify that you have a record type named Grant.
5. If you don’t see the Grant record type, create one.
    - Record Type Label: Grant
    - Record Type Name: Grant
    - Sales Process: Grant
    - Active: selected
6. Select the profiles that should have access to this record type.
7. Click **Next**.
8. Select the Grant Layout for the appropriate profiles.
9. Click **Save**.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_important.png)

Important If you already have a Grant record type but the name is something other than Grant, you still need to create a Grant record type. After installation you can point the Opportunity Record Type filter in the Grants this Year report to the correct Grant record type and delete the one you created just for the install.

## Install the Reports Package

Use the link to install the NPSP reports package.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note You must have a System Administrator profile to install the Reports package, as the System Administrator profile has the permissions necessary to successfully install.

1. Go to the [NPSP Reports and Dashboards Installer](https://install.salesforce.org/products/npsp/reports).
2. Log in with your Salesforce credentials.
3. Click **Install**.

## Hide Old NPSP Reports and Folders

If your org has the old NPSP report folders (NPSP 3.0 Donor Management Reports, NPSP 3.0 Grants Management Reports, NPSP 3.0 Membership Management Reports), we recommend that you phase them out by hiding the folders from your users.

Administrators will still see the old folders. That way, if a user asks for a specific old report, you'll still have access to it. If users don't ask about the old reports for a particular amount of time (defined by you, of course), you can decide if you want to delete the folders and Reports.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note If you org existed before Summer 2013, you may need to enable enhanced folder sharing before you can hide folders. See [Turn On Enhanced Folder Sharing for Reports and Dashboards](https://help.salesforce.com/articleview?id=analytics_sharing_enable.htm) for more information.

To hide the old reports folders from users:

1. Click the Reports tab.
2. In the row for the folder you want to hide, click ![Actions icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/reports_edit.png), then click **Share**.
3. To hide this folder from the user, click the edit icon ![Edit icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/reports_stop_share.png) next to the user's access setting. We recommend you hide the old NPSP 3.0 folders from all non-Admin users.
    
    ![Sharing settings for report folder](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/share_reports_folder.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)
    
    Note To change folder access so that users can only view reports, but not edit them, make sure access is set to View. We recommend you give View access on the new NPSP report folders to all non-Admin users. This decreases the chance of users accidentally overwriting your base reports.
4. Click **Done**.