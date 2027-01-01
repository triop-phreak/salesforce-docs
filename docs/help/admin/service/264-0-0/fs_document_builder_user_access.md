---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ce2b9cb181ac8b22fcb5d31a91bf52c983c1870aa51e12eb7b0e4b9975b58ee5
title: Give Users Access to Document Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_document_builder_user_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_document_builder_user_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d7c54ce3eabcc86137852ce6603df53d8a50d39592ce2892474d39c749c068e2
description: Assign users the standard permission sets for Document Builder, so they can create service document PDFs.
products:
  - Field Service
release: "264"
---
# Give Users Access to Document Builder

Assign users the standard permission sets for Document Builder, so they can create service document PDFs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d128194e72">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d128194e72 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d128194e72 ">Manage Users</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d128194e72 ">To create service documents with Document Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d128194e72 ">Field Service Document Builder Dispatcher, Field Service Document
              Builder Mobile, OR Field Service Document Builder Standard
              permission sets</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Users, and then select **Permission Sets**.
2. Select **Field Service Document Builder Dispatcher**, **Field Service Document Builder Mobile**, or **Field Service Document Builder Standard** for permission sets to assign to Field Service technicians, dispatchers, and admins.
    
    ![Document Builder standard permission sets](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_doc_builder_access_ootb.png)
3. To assign the permission sets to users, select **Manage Assignments**.
    
    Users who have been assigned these permission sets no longer have access to Service Reports, and the Create Service Report button no longer appears for them.

#### See Also

- [Assign Document Builder to Dispatchers and Mobile Workers](https://help.salesforce.com/s/articleView?id=service.fs_document_builder_perm_sets.htm&release=264.0.0&type=5 "Assign Document Builder to users who have been assigned the Field Service Dispatcher or Field Service Mobile permission set license.")