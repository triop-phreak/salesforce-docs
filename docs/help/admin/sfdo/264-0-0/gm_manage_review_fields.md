---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3e83ea16396d31d79fef35ae073b1b8a38464bb8e80494c018cee0dfeecb983b
title: Manage Review Fields on the Review Workspace
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/gm_manage_review_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.gm_manage_review_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4e154d76d1855028f965465ef232dc5e149f611ba8f633cf2481ee6a3e9acbb6
description: Customize the fields a reviewer completes on the Review Workspace.
products:
  - Nonprofit
release: "264"
---
# Manage Review Fields on the Review Workspace

Customize the fields a reviewer completes on the Review Workspace.

The side panel of the Review Workspace includes fields, such as Status and Comments, that your reviewers need to complete their review. To add fields to the side panel, update the Reviewer Feedback field set on the Reviews object.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-grants_management-264-0-0-production-enus/c86830f3-b90b-4e81-80f7-ed93206781af/images/icon_note.png)

Note This field set controls the side panel Review fields for all Review Workspaces. Learn how to create review fields or configure other aspects of the Review Workspace for individual reviews in [Create and Customize Reviews](https://help.salesforce.com/s/articleView?id=sfdo.gm_manage_reviews.htm&release=264.0.0&type=5 "Create, customize, and share a side-by-side review workspace to quickly evaluate Funding Requests.").

1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-grants_management-264-0-0-production-enus/c86830f3-b90b-4e81-80f7-ed93206781af/resources-product/images/setup.png), then click **Setup**.
2. Click **Object Manager.**
3. Click **Review**.
4. Click **Field Sets**.
5. Optionally, to create a customizable set of fields for your Review, click **New**.
    
    1. Create a field set for this Review by entering values for **Field Set Label**, **Field Set Name**, and **Namespace Prefix**.
    2. Click **Save**.
    3. Click **Edit** for this field set record.
    4. Drag and drop the Review fields administrators need to have available **In the Field Set**. By default, a Review always contains **Review Name**, **Status**, and **Comment** fields.
    5. Change the order of these fields by shifting them up or down in the list.
    6. Click **Save**.
6. Optionally, to update the existing or a default fieldset, click **Reviewer Feedback**.
    
    1. Adjust the fields or position of the fields in the field set.
    2. Save your changes.