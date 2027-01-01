---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a09c7dd49e32a7bbb53260345474be199cfb2ae5a8a15f934f66248ad815a7a
title: Standard Permission Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/perm_sets_standard.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.perm_sets_standard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ee267b85599f440644a777d0fe662bf764c53a9b9c1a9892ca79c6d90163053e
description: A standard permission set consists of a group of common permissions for a particular feature associated with a permission set license. Using a standard permission set saves you time and facilitates administration because you don’t need to create a custom permission set. Standard permission sets are managed by Salesforce and can’t be deleted.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Standard Permission Sets

A standard permission set consists of a group of common permissions for a particular feature associated with a permission set license. Using a standard permission set saves you time and facilitates administration because you don’t need to create a custom permission set. Standard permission sets are managed by Salesforce and can’t be deleted.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Contact Manager</strong>, <strong>Professional</strong>, <strong>Group</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Database.com</strong> Editions</td></tr></tbody></table>

To see which permission sets are standard, add Is Custom to your list view. The Is Custom box isn’t checked for standard permission set. Permission sets you created or cloned are indicated with a checkmark.

![A list view of permission sets with the "Is Custom" column to indicate which permission sets are custom or standard.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/access/images/standard_perm_column2.png)

Salesforce can update the permissions and settings in a standard permission set to account for new features or functionality. When this occurs, the Last Modified By field displays "salesforce.com, inc." and the timestamp for the update.

You can see all permissions enabled for a standard permission set on its summary page. Select a permission set, and then click **View Summary**.

Standard permission sets don’t count against your org’s permission set limits. You can clone a standard permission set as many times as you want, but you can’t edit it. Clones do count against your org’s permission set limits.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_example.png)

Example Let’s say you purchased 10 Sales Console User permission set licenses. You can do any of the following.

- Assign all 10 users to the Salesforce Console User permission set.
- Assign some of the users to the Salesforce Console User permission set, and assign the remainder to a clone of Salesforce Console User.
- Clone the Salesforce Console User permission set and assign different users to each clone, based on your org’s structure.