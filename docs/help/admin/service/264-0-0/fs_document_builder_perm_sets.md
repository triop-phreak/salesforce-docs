---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 30b8c28e9d9f70909a09159cdd9214f4153b2dea58b93489c8e062ed65ef4d92
title: Assign Document Builder to Dispatchers and Mobile Workers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_document_builder_perm_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_document_builder_perm_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 16c74f943ca88ca4177488b74bf4c768f7d3fb223d9ceec9b042e31b829a06bf
description: Assign Document Builder to users who have been assigned the Field Service Dispatcher or Field Service Mobile permission set license.
products:
  - Field Service
release: "264"
---
# Assign Document Builder to Dispatchers and Mobile Workers

Assign Document Builder to users who have been assigned the Field Service Dispatcher or Field Service Mobile permission set license.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d94952e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d94952e70 ">To create service documents with Document Builder on the desktop site or the mobile
              app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d94952e70 ">
              <p>Field Service Dispatcher permission set license </p>
              <p>OR</p>
              <p style="margin-bottom:0;">Field Service Mobile
                permission set license</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d94952e70 ">To assign a permission set to mobile workers and dispatchers:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d94952e70 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d94952e70 ">To create a permission set:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d94952e70 ">Manage Users</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note Document Builder isn’t available for Contractor and Contractor+ Licenses.

1. From Setup, in the Quick Find box, enter Users, and then select **Permission Sets**.
2. Create a permission set.
3. Give it a name, for example, Field Service Document Builder.
4. Leave the License picklist field blank, and then save your changes.
5. Scroll down to the System section and click **System Permissions**.
6. Click **Edit**, and then select **Document Builder** and **Lightning SDK for Field Service Mobile**. Save your changes.
7. To assign this permission set to users, click **Manage Assignments**.