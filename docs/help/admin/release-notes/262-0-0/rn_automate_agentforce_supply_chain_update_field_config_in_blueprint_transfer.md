---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 364bcca774191c18daed7ebfc49aa4a409127cdf9651d8bc1537400f3e8f13d5
title: Control How a Blueprint Import Affects Your Workspace Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_automate_agentforce_supply_chain_update_field_config_in_blueprint_transfer.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_agentforce_supply_chain_update_field_config_in_blueprint_transfer.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7aeabccf36a5221e5b0ad605bf79e949dc61fea258314f0c01f4341c78c6d703
description: When you import a blueprint from another workspace, you can now control how the import process affects your workspace's fields. For each field that needs review, update the suggested field, map to a different field, or add a field in your workspace.
products:
  - Cross Cloud
release: "262"
---
# Control How a Blueprint Import Affects Your Workspace Fields

When you import a blueprint from another workspace, you can now control how the import process affects your workspace's fields. For each field that needs review, update the suggested field, map to a different field, or add a field in your workspace.

**Where:** This feature applies to an Agentforce Operations workspace that's external to Salesforce for an additional cost. To purchase an Agentforce Operations license, contact your Salesforce account executive.

**Why:** Previously, the import process mapped fields with matching names and types automatically, regardless of any other configuration differences. It never updated your workspace fields to match the source. Now, you can review and control those updates before they're applied.

**How:** While importing a blueprint, in the **Roles and fields** step, review the fields under **Needs review**. These fields match your workspace fields by name and type but have different configurations.

Each field under **Needs review** shows a badge indicating the action that the import process plans to take. A **Create** badge means the import adds a field to your workspace. An **Update** badge means that the import overwrites your existing workspace field's configuration, incrementing the field version.

To map a needs-review field to a different field in the current workspace, select the other field from the dropdown. When you select a different field, the import process overwrites your field's current configuration with a new version containing the imported field's configuration.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/images/icon_important.png)

Important

The import process overwrites fields without warning, including fields in use by published blueprints. After importing, open draft versions of affected blueprints to review field version changes.

#### See Also

- [_Salesforce Help_: Import a Blueprint from Another Workspace](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprint_transfer.htm&type=5&language=en_US)