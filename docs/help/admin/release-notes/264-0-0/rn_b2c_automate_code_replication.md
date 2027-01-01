---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 54cdab2fcaa24def040fbb48720ae17a7e4c3fb4d3d8b8a4978d10a7cb330c46
title: Automate Code Replication with JSON Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_b2c_automate_code_replication.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_b2c_automate_code_replication.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dca682ef7a2294cffb7b1a9106d7189e742897ca7e5925a7f358a6654d585a75
description: Automate code replication from your staging instance to production or development without creating a replication process in Business Manager. Configure each run with a JSON parameter, so you can transfer, activate, or roll back code the same way every time.
products:
  - Cross Cloud
release: "264"
---
# Automate Code Replication with JSON Configuration

Automate code replication from your staging instance to production or development without creating a replication process in Business Manager. Configure each run with a JSON parameter, so you can transfer, activate, or roll back code the same way every time.

**Where:** This change applies to B2C Commerce.

**How:** Add the `ExecuteCodeReplication` job step to a job on a staging instance. Configure the operation with the `ReplicationConfiguration` JSON parameter. Set the operation to one of these values:

- `transfer`: Copies a code version to the target instance.
- `activation`: Activates the code version that was transferred last to the target.
- `transfer_and_activation`: Transfers a code version to the target and then activates it.
- `undo`: Rolls back the last code replication after activation.

For transfer operations, select the currently active code version or specify a code version ID in `code_version`. Omit `code_version` for `activation` and `undo`.

To defer activation, run `transfer` and then run `activation` later. The activation step activates the version that was transferred last to the target.

The target is either a production or a development instance. If the JSON is invalid or a required value is missing, the step fails and writes an actionable error to the job log.

#### See Also

- [_B2C Commerce Developer Documentation_: B2C Commerce Job Step API](https://salesforcecommercecloud.github.io/b2c-dev-doc/docs/current/jobstepapi/html/index.html)