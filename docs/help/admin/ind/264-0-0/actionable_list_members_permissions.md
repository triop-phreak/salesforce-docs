---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a14e9b75a2b591afe18298458e0d5e6bf86fc13cac7afee96ad42987ec7c722f
title: Actionable List Members Add-Ons and Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/actionable_list_members_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.actionable_list_members_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 72f94feb36f81251dccc89cd57b996616eaba4a44571aa6fc52b4431ac547efd
description: Users access Actionable List Members in their Salesforce org through supported editions, add-ons, and permissions.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Actionable List Members Add-Ons and Permissions

Users access Actionable List Members in their Salesforce org through supported editions, add-ons, and permissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Professional</strong>, <strong>Starter</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

## Required Add-Ons

The products and add-on licenses in your Salesforce org determine whether you have Actionable List Members. To give users access to Actionable List Members, your org must have the Industry Sales Excellence add-on license.

## Required Permissions

Assign the Actionable Segmentation permission set to your users who use Actionable List Members.

To see what’s included in a permission set, click **View Summary** on the permission set’s detail page in Setup.

## Customizing Permissions

If you customize Actionable List Members—for example, by adding fields—create a custom permission set. To remove user permissions from the default permission set, create a muting permission set. Then, use permission set groups to assign users the default permission set in addition to your custom permission sets. This approach is an alternative to cloning permission sets and ensures that users always have the latest default permissions.