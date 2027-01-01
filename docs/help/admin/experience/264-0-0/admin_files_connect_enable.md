---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6c3345a19b273a5462090236bb59fdb996fd7d9620e74ae52124ccdab18e833e
title: Enable Salesforce Files Connect for Your Organization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/admin_files_connect_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.admin_files_connect_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8e5299d3be1cc8881ec39c4919d90d657fd3e1612867ea822e52a1e91d026a13
description: Let users search and share files from external systems like Google Drive and SharePoint.
products:
  - Experiences
release: "264"
---
# Enable Salesforce Files Connect for Your Organization

Let users search and share files from external systems like Google Drive and SharePoint.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Files Connect for cloud-based external data sources is available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d40436e73">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40436e73 ">To enable Salesforce Files Connect:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40436e73 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Files Connect in the Quick Find box, and then select **Files Connect**.
2. Click **Edit**, and then select **Enable Files Connect**.
3. For File Sharing, select one of the following:
    
    - **Copy** — stores a copy of external files in Salesforce. If files are shared with a Chatter group, all group members can access the files, even if they lack access to the external system.
    - **Reference** — points to external files stored outside Salesforce. No file previews are available, and file downloads require user access to the external system. (Users must enter credentials for the system in the Authentication Settings for External Systems section of personal setup).
    
    Choose Copy mode if your organization shares files with external customers or partners. Choose Reference mode to reflect access restrictions from the external system in Salesforce.

Regardless of sharing mode, files in Salesforce don’t reflect file revisions in external systems. However, Reference mode points to the latest versions in those systems.

#### See Also

- [The Files Connect Setup Process](https://help.salesforce.com/s/articleView?id=experience.admin_files_connect_overview.htm&release=264.0.0&type=5 "The setup process for Files Connect varies by external data source.")
- [Let Users and Administrators Access Files Connect Data Sources](https://help.salesforce.com/s/articleView?id=experience.admin_files_connect_perm.htm&release=264.0.0&type=5 "After you enable Files Connect, give users and administrators permission to access specific external data sources from Salesforce.")