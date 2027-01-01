---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6ab0c61c22bc88c650c752dae89d18c93d32ab81e3862215ae17260f591d24ec
title: Create Interest Tags
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_create_interest_tags.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_create_interest_tags.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 02a7fdfa556f6c2b5a389ec09da046ed0116dd258b2efa9d7138d01f90615323
description: Create interest tags and relate them to tag categories. Each interest tag can be assigned to up to three tag categories.
products:
  - Manufacturing
release: "264"
---
# Create Interest Tags

Create interest tags and relate them to tag categories. Each interest tag can be assigned to up to three tag categories.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_assign_interest_tags_permissions_to_users.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and required permissions for Interest Tags.">View product and edition availability</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1303e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1303e62 ">To create Interest Tags:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1303e62 ">A product-provided permission set and other required permissions. <a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_assign_interest_tags_permissions_to_users.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and required permissions for Interest Tags.">Learn
                more</a>. </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-interest_tags-264-0-0-production-enus/16e70638-7136-4baf-b40c-7b80d28c30d5/images/icon_important.png)

Important Make sure that you've created tag categories before you create interest tags. The Tag Category field is required when creating an interest tag record. If your org is using Topics, you can't have interest tag names identical to topic tag names. Check for existing topic tags by creating a report. We recommend either editing or removing topic tag names that you want to use as interest tags. Alternatively, avoid using Topics entirely if you're also using Interest Tags.

1. Select **Interest Tags** from the navigation bar.
2. In the Interest Tags list view, click **New**.
3. Enter a Tag Name and Description.
4. Select a Tag Category and click **Save**.
    
    ![Create New Interest Tag](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-interest_tags-264-0-0-production-enus/16e70638-7136-4baf-b40c-7b80d28c30d5/interest_tags/images/fsc_admin_create_new_interest_tag.PNG)