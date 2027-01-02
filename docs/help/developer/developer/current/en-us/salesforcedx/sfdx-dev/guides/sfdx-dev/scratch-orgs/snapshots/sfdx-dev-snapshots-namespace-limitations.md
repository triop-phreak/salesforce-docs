---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 57538232bd611ce6d5e5748336dfff3a36abb9f085a3a5093bd7cc1170bb57a1
title: Create a Snapshot for Use with Namespaced Scratch Orgs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/scratch-orgs/snapshots/sfdx-dev-snapshots-namespace-limitations.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-snapshots-namespace-limitations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 87017c51cc7f605e04c5b39df0d1901f5a2370271ca0b457b9df4003a6e03f81
products:
  - Salesforce Platform
---

# Create a Snapshot for Use with Namespaced Scratch Orgs

While you can't use a namespaced scratch org to create a snapshot, you can create a namespaced scratch org from a snapshot. That way, you can deploy namespaced metadata to the scratch org. Snapshots are intended to include only dependent packages, metadata, and test data.

1.  Create and register the namespace in the Dev Hub org and add it to the sfdx-project.json file.

2.  When you create the scratch org that you plan to use as the source of the snapshot, be sure to indicate the `--no-namespace` flag.

3.  [Create the scratch org snapshot](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-snapshots-create.md).

4.  [Create a scratch org based on the snapshot](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-snapshots-create-scratch-org.md).

    The resulting scratch org has a namespace, which means that any unpackaged metadata from the snapshot is now namespaced in the resulting scratch org.

**See Also**

- [Link a Namespace to a Dev Hub Org](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_reg_namespace.htm)
