---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 883a9a5244a067a627915c642a8a4f3c3897d760eb252bdc2bfb758249b941d9
title: Set Up User Permissions for Field Service Mobile Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_builder_setup_perms.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_builder_setup_perms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 46635a9286c45855cb599f88d039072f284a17f427425ae8b0d63b4803f2f72e
description: Let mobile users see the configuration.
products:
  - Field Service
release: "264"
---
# Set Up User Permissions for Field Service Mobile Builder

Let mobile users see the configuration.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d119004e41">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d119004e41 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d119004e41 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Users, and then select **Permission Sets**.
2. Select the permission set that’s assigned to mobile workers. See [Give Users Access to the Field Service Mobile App](https://help.salesforce.com/s/articleView?id=service.mfs_perms_standard.htm&type=5&language=en_US).
3. Click **System Permissions**, and then click **Edit**.
4. Enable **Lightning SDK for Field Service Mobile** and **Custom Applications for Field Service Mobile.**
5. Save the permission set.