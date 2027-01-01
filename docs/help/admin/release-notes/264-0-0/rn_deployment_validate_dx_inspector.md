---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ae211649c758ee6cda2f288e0da288c9daad477f639fceee32624ccdc4ed878
title: Validate Metadata Changes Through DX Inspector Before Deployment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_deployment_validate_dx_inspector.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_deployment_validate_dx_inspector.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7cf5f103ea5866c7198775944dfa11ac49f9cd90d36456a9d3a69e32e3e66cd9
description: You can validate changes against a target org without deploying them right away. Identify deployment issues, and then deploy your changes within 10 days of a successful validation without repeating the process. You can select which Apex tests to run as part of the validation. Validate-only deployments support metadata, not configuration data.
products:
  - Cross Cloud
release: "264"
---
# Validate Metadata Changes Through DX Inspector Before Deployment

You can validate changes against a target org without deploying them right away. Identify deployment issues, and then deploy your changes within 10 days of a successful validation without repeating the process. You can select which Apex tests to run as part of the validation. Validate-only deployments support metadata, not configuration data.

**Where:** This feature applies to all sandboxes and scratch orgs accessed through Lightning Experience in Professional, Enterprise, Performance, Unlimited, and Developer editions.

**When:** This feature is available on a rolling basis starting November 5, 2026.

**Who:** This feature is available to sandbox and scratch org users with the Customize Application user permission.

**How:** To deploy successfully validated changes without rerunning Apex tests, select a test option other than **Default**. Tests must pass and meet Apex code coverage requirements. Starting another validation replaces the previous validation. Running a standard deployment makes complete deployment unavailable for previously validated changes.

#### See Also

- [_Salesforce Help_: Run a Validate-Only Deployment](https://help.salesforce.com/s/articleView?id=platform.run_validate_only_deployment.htm&language=en_US)