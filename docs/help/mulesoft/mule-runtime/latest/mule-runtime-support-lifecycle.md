---
product: Mule Runtime
version: 4.13
is-latest-version: true
keywords: lts, edge, support lifecycle, standard support, extended support, end of life, eol
---

# Mule Runtime Support Lifecycle

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Mule runtime versions move through a structured support lifecycle before reaching End of Life (EOL).
Understanding each phase helps you plan upgrades, stay compliant, and avoid unexpected operational
issues.

For specific version release dates and support end dates, see
[Edge and LTS Releases for Mule](../../release-notes/mule-runtime/lts-edge-release-cadence).

## Support Tiers

### Standard Support

During Standard Support, MuleSoft provides full product support, including new features, bug fixes,
security updates, and monthly patch releases. All deployment actions are available.

### Extended Support

During Extended Support, MuleSoft provides critical bug fixes and security updates only. New
features aren’t available in this phase. Extended Support is a planned transition window that gives
you time to upgrade before the version reaches EOL.

When Standard Support ends, the version automatically enters Extended Support. When Extended Support
ends, the version reaches EOL.

## LTS Version Support Durations

Long-Term Support (LTS) versions receive a minimum of 18 months of Standard Support followed by a
minimum of 6 months of Extended Support. This coverage makes LTS versions the right choice if you
want to minimize the frequency of runtime upgrades.

Edge versions receive shorter support windows. See the release cadence page for version-specific
dates.

## Operational Restrictions by Lifecycle Stage

What you can do with a Mule runtime version depends on its lifecycle stage and your deployment
model.

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Action</th><th>Standard Support</th><th>Extended Support and EOL</th></tr></thead><tbody><tr><td><p>Deploy new applications</p></td><td><p>Supported on all deployment models.</p></td><td><p>CloudHub and CloudHub 2.0: Deploy only to versions under Standard Support.<br>Runtime Fabric: Deploy to versions under Standard or Extended Support; deploying to EOL versions isn’t supported.<br>Hybrid Standalone: Supported while the version is within the support period.</p></td></tr><tr><td><p>Redeploy or update existing applications</p></td><td><p>Supported on all deployment models.</p></td><td><p>CloudHub and CloudHub 2.0: Supported until End of Extended Support.<br>Runtime Fabric: Supported when a build tag is provided.<br>Hybrid Standalone: Supported.</p></td></tr><tr><td><p>Restart applications</p></td><td><p>Supported on all deployment models.</p></td><td><p>CloudHub and CloudHub 2.0: Supported until End of Extended Support, after which MuleSoft force-upgrades running applications.<br>Runtime Fabric: Supported after EOL using the same runtime version.<br>Hybrid Standalone: Supported while the version is within the support period.</p></td></tr><tr><td><p>Receive patch updates</p></td><td><p>Monthly patch updates including bug fixes and security updates.</p></td><td><p>Critical bug fixes and security updates only.</p></td></tr></tbody></table>

For the complete per-deployment-model breakdown, see
[Deployment Models and Application Lifecycle Management](../../release-notes/mule-runtime/lts-edge-release-cadence#deployment-models-and-application-lifecycle-management).

## End-of-Life Implications

When a version reaches EOL, the behavior depends on your deployment model:

- CloudHub and CloudHub 2.0: MuleSoft force-upgrades running applications to the latest supported
  version during the monthly upgrade window. Because all CloudHub apps are automatically managed,
  they always run under Standard Support after a forced upgrade.

- Runtime Fabric: You can’t deploy new applications. You can still restart or redeploy existing
  applications using the same EOL runtime version.

- Hybrid Standalone: You can still deploy new applications. When a runtime server running an EOL
  version connects to Anypoint Platform, MuleSoft reserves the right to close that connection.

Running an unsupported version means MuleSoft support can’t assist with issues specific to that
version, and your applications are exposed to unpatched security vulnerabilities. Plan upgrades
before versions reach EOL to avoid these risks.

## See Also

- [Edge and LTS Releases for Mule](../../release-notes/mule-runtime/lts-edge-release-cadence)

- [Mule Upgrade Tool](mule-upgrade-tool)

- [Upgrade and Update Mule Runtime](../../release-notes/mule-runtime/upgrade-update-mule)

- [MuleSoft Support Policy](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/versioning-back-support-policy.pdf)
