---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 38a181320a7c1202ab927913b8ff4cc8df6b5b2332b40fb695e5ced943ec15e5
title: Custom Permission Set Groups Update
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_upgrade_custom_permission_set_groups_update.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_upgrade_custom_permission_set_groups_update.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e514323395e4137920e2b921b2f00c2126f9bb5d3df3f9bd24ee154e1326dbf3
description: Starting Winter ’27 release, if you have created a custom permission set group, then a known issue prevents the correct calculation of net aggregate Field-Level Security (FLS) permissions. This problem is related to the CategorySequence field on the ProductClassificationAttr and ProductAttributeDefinition objects.
products:
  - Revenue Cloud
release: "264"
---
# Custom Permission Set Groups Update

Starting Winter ’27 release, if you have created a custom permission set group, then a known issue prevents the correct calculation of net aggregate Field-Level Security (FLS) permissions. This problem is related to the CategorySequence field on the ProductClassificationAttr and ProductAttributeDefinition objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d64661e40">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d64661e40 ">To update the custom permission set group:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d64661e40 ">Product Catalog Management Designer</td>

          </tr>
        </tbody>
      </table>

When your Salesforce org upgrades to Winter ’27, users in these pre-existing custom permission set groups may lack the required permissions for new fields. As a result, product data won't be fetched correctly, leading to potential data access issues.

To resolve the issue, recalculate the permissions after your Salesforce org upgrades to Winter ’27.

1. From Setup, in the Quick Find box, enter Permission Set Groups and select it.
2. Open the custom permission set group with one of the permissions:
    
    - Product Catalog Management Designer
    - Product Catalog Management Viewer
    - Product Catalog Management Customer Community User
    - Product Catalog Management Partner Community User
3. Click **Recalculate** to update the permission inside the group.