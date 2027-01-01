---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 049609f8ac331a872614eb1bad4d8893a4baf5adb8c26b5471967abefd497ce5
title: Publish a Configuration for the Field Service Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_builder_config_publish.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_builder_config_publish.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7a90645004c19d8c2def906de05dbd4e50acc91a3829c08b3b541511d8e63eab
description: Give users access to your customized tabs in the Field Service mobile app.
products:
  - Field Service
release: "264"
---
# Publish a Configuration for the Field Service Mobile App

Give users access to your customized tabs in the Field Service mobile app.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d53209e41">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d53209e41 ">For admins to create and manage email templates and content in a builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53209e41 ">Customize application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d53209e41 ">For mobile app users to customize using App Setup menu options:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53209e41 ">Custom applications for Field Service mobile</td>

          </tr>
        </tbody>
      </table>

1. From the Mobile App Builder status bar, click **Publish**.
    
    The Publish button is available when the configuration is in a draft state (if it has never been published or when changes occurred since the last publish date).
2. Select the profiles that can view your app configuration.
3. If no conflicts exist, click **Assign**.
4. If conflicts exist, click **Next**.
5. Review the assignment changes you’re about to make. Take one of these actions.
    - Confirm that you want to override the current assignments and click **Override & Publish**.
    - To change the selected assignments, click **Cancel & Back**.