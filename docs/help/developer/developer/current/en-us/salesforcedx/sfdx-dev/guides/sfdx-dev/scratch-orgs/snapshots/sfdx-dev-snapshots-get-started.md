---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4397e715d7a867dd7a5a75d1706cffa9319584cb3fc90da541a4263ec8ae1b70
title: Get Started with Scratch Org Snapshots
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/scratch-orgs/snapshots/sfdx-dev-snapshots-get-started.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-snapshots-get-started.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 146b82bd690f857c104364ca078b38a7127f18edb959d8fb3ecfbd03161a060f
products:
  - Salesforce Platform
---

# Get Started with Scratch Org Snapshots

Install the required Salesforce DX tools, then enable Dev Hub and Scratch Org Snapshots in an org, usually your production org.

- [Install Salesforce CLI](https://developer.salesforce.com/tools/salesforcecli).
- [Enable Dev Hub](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_setup_enable_devhub.htm) in your production org.
- [Authorize your Dev Hub org](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_auth.htm). The Dev Hub org is the org you use to create and manage scratch orgs.
- [Enable Scratch Org Snapshots in the Dev Hub org](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-snapshots-enable-snapshots-devhub.md).
- [Provide users with permissions to create snapshots](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-snapshots-assign-permset-and-licenses.md).

- **[Enable Scratch Org Snapshots in the Dev Hub Org](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-snapshots-enable-snapshots-devhub.md)**


    A snapshot must belong to the Dev Hub org that you’re using to create the scratch orgs.

- **[Assign a License and Permissions to Snapshot Users](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-snapshots-assign-permset-and-licenses.md)**


    Provide all non-admin Scratch Org Snapshots users with a supported license and access to the required scratch org and snapshot objects. Dev Hub (production org) admins can create and manage snapshots by default.
