---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 83049c87aa5f33a636c6252086eb5d22f448f620c822d0c6d85e81733fd0fd6e
title: Criteria-Based Search and Filter Editions and Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/criteria_based_search_filter_editions_perms.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter_editions_perms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 83eb8504c4c6065af34ba197601272922565b989b3b12d65e6ca5a45ccf25289
description: Review the supported products, editions, and required permissions for Criteria-Based Search and Filter.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Criteria-Based Search and Filter Editions and Permissions

Review the supported products, editions, and required permissions for Criteria-Based Search and Filter.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Automotive Cloud</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Consumer Goods</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Manufacturing Cloud</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Nonprofit Cloud</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Nonprofit Cloud for Grantmaking</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Public Sector Solutions</td></tr></tbody></table>

## Criteria-Based Search and Filter Permissions

Salesforce admins and users need the Use Criteria-Based Search and Filter system permission to configure and use criteria-based search and filter capabilities. The products and licenses in your org determine whether you have access to this permission and how you assign it. Typically, this permission is included in the Criteria-Based Search and Filter permission set.

## Other Required Permissions

To let Salesforce admins and Analytics Cloud Integration Users transform and update data in the searchable object using Data Processing Engine (DPE), assign the Data Pipelines Base User permission set.

Users must also have the required object-level and field-level permissions for all source objects that are used in the search. Some products provide permission sets that include this object access. For example, in Automotive Cloud, the Automotive Foundation User permission set provides access to the objects and fields used in vehicle inventory search.

## Customizing Permissions

If you customize this feature, such as adding fields, create a custom permission set. If you want to remove user permissions from the default permission set, create a muting permission set. Then, use permission set groups to assign users the default permission set in addition to your custom permission sets. This approach ensures users always have the latest default permissions and is an alternative to cloning permission sets.

#### See Also

- [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&type=5&language=en_US)
- [Permission Set Groups](https://help.salesforce.com/s/articleView?id=platform.perm_set_groups.htm&type=5&language=en_US)