---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2f59fb19e9705604516f331104a4f99ddeb321c0b5293dce6d0a73b674474d32
title: Replicate Data 360 Sandboxes Using Cloning
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_use_cloning_to_replicate_data360_sandboxes.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_use_cloning_to_replicate_data360_sandboxes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2699b9d36cbcda2c7d74872f332faa57539ca94c99c49f78268ee62a82fee1d7
description: Clone an existing parent sandbox to reuse Data 360 metadata and configurations, create testing environments faster, and streamline complex DevOps workflows. When you clone a sandbox with Data 360 provisioned, you automatically carry over the same Data 360 metadata and configurations to the cloned sandbox. This process saves setup time and avoids manual configuration.
products:
  - Data 360
release: "264"
---
# Replicate Data 360 Sandboxes Using Cloning

Clone an existing parent sandbox to reuse Data 360 metadata and configurations, create testing environments faster, and streamline complex DevOps workflows. When you clone a sandbox with Data 360 provisioned, you automatically carry over the same Data 360 metadata and configurations to the cloned sandbox. This process saves setup time and avoids manual configuration.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Example

Quickly create identical environments for testing, QA, or user-acceptance testing without manually recreating configurations. For example, you can clone a development sandbox called Dev\_Sbx\_1 that contains configured workflows, integrations, custom settings, and metadata. The result is a new sandbox environment with the same setup and configurations, which you can use to test or validate immediately in a consistent environment.

## When to Clone, Create, and Refresh a Sandbox

This table compares creating, cloning, and refreshing a sandbox. Use a new sandbox for development, testing, and training. Clone a sandbox to copy its data and metadata into another sandbox. Refresh an existing sandbox to update its contents.

   
| Feature | Create (New) | Clone (Copy) | Refresh (Update) |
| --- | --- | --- | --- |
| Source Material | Production | Existing sandbox | Production |
| Data 360 metadata | Blank Data 360 instance | Copies of data streams, data model objects (DMOs), relationships, and identity resolutions | Current production setup that overwrites existing sandbox configurations |
| Data kits | Install manually from production that uses a package. | Inherit data kits from the source sandbox. | Resync data kits from production, but override local changes. |
| Data streams | Recreate data streams from scratch. | Copy definitions, but reauthorize connections. | Update definitions, but reauthenticate connections. |
| Production that uses data | Excluded | Metadata only | Metadata from production (replaces all sandbox data) |
| Primary use case | Test a new Data 360 implementation strategy. | Create a parallel development environment for multiple team members. | Sync the test environment with the latest production schema or rules. |

## Best Practices for Cloning Data 360 Sandboxes

To use your cloned work immediately, follow these tips:

- Create a sandbox with your standard Data 360 architecture.
- When cloning, use names that reflect the lifecycle stage (for example, `D360_QA_Sprint22`) to track which configuration version you cloned.
- Keep your credentials ready to activate the data streams in the new clone. Cloning copies the mappings but excludes access credentials, such as Amazon S3 or Google passwords and keys.

## Considerations When Cloning a Data 360 Sandbox

Provision Data 360 in a cloned sandbox from an active parent sandbox that has a valid Data 360 setup. The cloning process copies only metadata and bypasses data replication.

- **[Clone a Data 360 Sandbox](https://help.salesforce.com/s/articleView?id=data.c360_clone_a_data360_sandbox.htm&release=264.0.0&type=5)**  
    Create a Data 360 sandbox by cloning an existing configured sandbox to save time and maintain environment consistency. Cloning saves time by automatically copying data model objects, relationships, identity resolution rules, and data stream definitions from the source sandbox to the clone.

#### See Also

- [_Salesforce Help_: Clone a Data 360 Sandbox](https://help.salesforce.com/s/articleView?id=data.c360_clone_a_data360_sandbox.htm&release=264.0.0&type=5 "Create a Data 360 sandbox by cloning an existing configured sandbox to save time and maintain environment consistency. Cloning saves time by automatically copying data model objects, relationships, identity resolution rules, and data stream definitions from the source sandbox to the clone.")