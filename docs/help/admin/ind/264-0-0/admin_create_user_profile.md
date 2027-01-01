---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e4c1613344185e1cea6bd56f8c402c8ad107ef1aa70678e051205f0002f34c22
title: Create and Assign User Profiles for Document Checklist Items
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_create_user_profile.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_create_user_profile.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9d350023db0f20d876215000a6ba517726d357a64892fe050bbbce3d6b338dd3
description: Create and assign profiles with access to document checklist items to your users.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create and Assign User Profiles for Document Checklist Items

Create and assign profiles with access to document checklist items to your users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Consumer Goods Cloud, Education Cloud, Financial Services Cloud, Health Cloud, Insurance, Manufacturing Cloud, Media Cloud, Net Zero Cloud, Nonprofit Cloud, Public Sector Solutions, and Rebate Management</td></tr></tbody></table>

If you have existing profiles for the users that need access to document checklist items, follow these instructions for each of them.

1. From Setup, in the Quick Find box, enter Profiles, then select **Profiles**.
2. On the Profiles page, click **Clone** next to the profile you want to add document checklist item access to.
3. Enter a name for the cloned profile and save.
4. On the Profile Edit page, click **Edit**.
5. Under Standard Object Permissions, select the necessary permissions for Document Checklist Items and click **Save**.
6. From Setup, select **User** | **User**.
7. Click **Edit** next to the user that you want to assign the new profile to.
8. On the User Edit page, select the new profile from the Profile drop-down list and click **Save**.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_management-264-0-0-production-enus/cedbf09a-54b0-4c5f-8a19-9b80ecc15a7d/images/icon_example.png)

Example

You create a loan officer profile based on the standard user and select read, edit, create, and delete basic access. That access gives loan officers the ability to support their customers. You then create a compliance officer profile based on the standard user and select read. That access allows compliance officers to view records relevant to their jobs, but blocks them from modifying records.

#### See Also

- [Update User Profiles for Document Checklist Items](https://help.salesforce.com/s/articleView?id=ind.admin_update_user_profiles.htm&release=264.0.0&type=5 "Add the relevant permissions for the Document Checklist Item object to your user profiles.")
- [Object Permissions](https://help.salesforce.com/articleView?id=users_profiles_object_perms.htm&language=en_US)