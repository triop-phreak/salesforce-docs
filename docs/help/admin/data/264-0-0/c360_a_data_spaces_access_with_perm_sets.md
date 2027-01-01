---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bd2dceb051ad2a5da378218000334be0886c9ae81d994db05901c0d17558a04f
title: Data Space Access with Permission Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_data_spaces_access_with_perm_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_data_spaces_access_with_perm_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 612eb8fb0c9f6a2bf26f08df68ac18f2824e4e942fd3d445ca2776ef47514a2e
description: "To grant users access to a data space, add a data space access entry to a permission set. Each entry controls these settings:"
products:
  - Data 360
release: "264"
---
# Data Space Access with Permission Sets

To grant users access to a data space, add a data space access entry to a permission set. Each entry controls these settings:

- Record-level access: Determines how much data within the data space a user can see, ranging from no record access to access based on a related record or full access.
- Object and schema visibility: Determines whether the user sees only objects permitted by your governance policies or every object supported in the data space.
- Feature-level permissions: Configures separate view and customize permissions for activations, segments, identity resolution, calculated insights, data shares, data applications, search, and secondary indexes.

## Data Space Access Levels

- Describe-only: Use when a user or integration must view the data space schema without querying actual records.
- Policy-filtered object visibility (default): Use for least-privilege setups—this option respects your existing governance policies.
- All objects visibility: Use when a permission set must query every object in the data space, bypassing per-object policy filtering.
- Parent-based access: Use when users must see related records only through a parent record to which they have access. This mode requires full object visibility and turns off individual feature-customization permissions.

## Configuration Methods

Data space access entries are stored on the permission set as metadata. Admins can configure this setting in Setup on the permission set, or deploy it through metadata deployment (change sets, source tracking, or packages) for consistent rollout across orgs.

#### See Also

- [_Salesforce Developer Docs_: PermissionSet](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-permissionset.html#dataspacescopeaccess-type)