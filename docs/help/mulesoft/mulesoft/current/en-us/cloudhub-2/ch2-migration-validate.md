---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 9411f899ebe1ebb121ddbbad56472b2ed9af62ebbf875225175e1d6d9bdbfeac
title: Validate and Switch Traffic
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/cloudhub-2/ch2-migration-validate.md
canonical_url: https://docs.mulesoft.com/cloudhub-2/ch2-migration-validate
source_site: docs.mulesoft.com
content_type: documentation
content_hash: eab34189b13c2d239cdd9499dbcf63e4fc4167c7be550f0e95a442c287f25814
description: MuleSoft Documentation Site
products:
  - CloudHub 2.0
latest: true
---
---
product: CloudHub 2.0
---

# Validate and Switch Traffic

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Validate a CloudHub 2.0 app after deployment by switching traffic in stages, monitoring health and
rollback thresholds, updating DNS, and completing the cutover.

The process has two phases.

1.  [Switch Traffic](https://docs.mulesoft.com/cloudhub-2/ch2-migration-validate-switch) — Identify your traffic source, shift traffic in
    stages, and watch for rollback conditions.

2.  [Validate and Complete the Cutover](https://docs.mulesoft.com/cloudhub-2/ch2-migration-validate-cutover) — Verify the migration,
    update DNS, fail over the DLB, and decommission the CloudHub application.

## Contact Support for Migration Issues

If you encounter issues during or after traffic switching, gather the following information before
contacting [MuleSoft Support](https://help.mulesoft.com/s/support).

- Org ID, environment name, and control plane/region (e.g., `usa-e1`, `deu-c1.n`).

- CloudHub 1.0 application name and CloudHub 2.0 deployment ID.

- Private space name and ID.

- Timestamps with timezone of when the issue occurred.

- `x-request-id` header values from failed requests (if applicable).

- Replica status and reason (from the CloudHub 2.0 application’s **Deployments** tab).

- DLB name and failover status.

- Traffic switch percentage at the time the issue occurred.

Include this information in your support case to help engineering teams diagnose network, routing,
and application state issues quickly.

## See Also

- [Migrate Applications](https://docs.mulesoft.com/cloudhub-2/ch2-migration-apps)

- [Finalize and Decommission](https://docs.mulesoft.com/cloudhub-2/ch2-migration-finalize)

- [Troubleshoot Migration Issues](https://docs.mulesoft.com/cloudhub-2/ch2-migration-troubleshoot)

- [Configuring Endpoints and Paths for Apps Deployed to a Private Space](https://docs.mulesoft.com/cloudhub-2/ch2-config-endpoints-paths)

- [Permissions by Product in Anypoint Platform](https://docs.mulesoft.com/access-management/permissions-by-product)
