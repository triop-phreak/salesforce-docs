---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 15aed6ffed07768f6c1507418adf1542be2fdbc0e519e8914915e7a7784cd968
title: Update User Profiles for Document Checklist Items
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_update_user_profiles.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_update_user_profiles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e70efffffd9d8f95d624476e03b1e109678760fd87e812ba6e0ccef2e42b75ba
description: Add the relevant permissions for the Document Checklist Item object to your user profiles.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Update User Profiles for Document Checklist Items

Add the relevant permissions for the Document Checklist Item object to your user profiles.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Consumer Goods Cloud, Education Cloud, Financial Services Cloud, Health Cloud, Insurance, Manufacturing Cloud, Media Cloud, Net Zero Cloud, Nonprofit Cloud, Public Sector Solutions, and Rebate Management</td></tr></tbody></table>

1. From Setup, in the Quick Find box, enter Profiles, then select **Profiles**.
2. On the Profiles page, click **Edit** next to the profile you want to add document checklist item access to.
3. On the Profile Edit page, under Standard Object Permissions, select the necessary permissions and save.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_management-264-0-0-production-enus/cedbf09a-54b0-4c5f-8a19-9b80ecc15a7d/images/icon_example.png)

Example

You have existing profiles for loan officer and compliance officer. Edit the loan officer profile and select read, edit, create, and delete basic access so that those users are able to fully support their customers. Edit the compliance officer profile and select read so that those users are able to view records relevant to their jobs.

#### See Also

- [Create and Assign User Profiles for Document Checklist Items](https://help.salesforce.com/s/articleView?id=ind.admin_create_user_profile.htm&release=264.0.0&type=5 "Create and assign profiles with access to document checklist items to your users.")
- [Object Permissions](https://help.salesforce.com/articleView?id=users_profiles_object_perms.htm&language=en_US)