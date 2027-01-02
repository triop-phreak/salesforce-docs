---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 23b3bada6267dc8dce9b3d199f7d863065dff871d034638404acf71cddb0a369
title: Omni Gateway Version Lifecycle
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/gateway/latest/gateway-version-lifecycle.md
canonical_url: https://docs.mulesoft.com/gateway/latest/gateway-version-lifecycle
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 4d08c68a0491043db076374a0e6fe02e825438c49573cbff19bda02f36626e51
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.15"
latest: true
---
---
product: Omni Gateway
version: 1.15
is-latest-version: true
---

# Omni Gateway Version Lifecycle

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Starting with Omni Gateway 1.9, MuleSoft introduces two new release channels, Edge and Long-term
Support (LTS). These release channels are available for both Managed and Self-Managed Omni Gateway.

## Edge and LTS Releases for Omni Gateway

Consider the information in this table to determine which release channel best suits your
requirements.

<table><colgroup><col> <col> <col> <col></colgroup><thead><tr><th>Channel Type</th><th>Release Cadence</th><th>Differentiators</th><th>Support Coverage</th></tr></thead><tbody><tr><td><div><div><p><strong>Edge</strong></p></div></div></td><td><div><div><p>Three times per year</p></div><div><ul><li><p>May</p></li><li><p>August</p></li><li><p>November</p></li></ul></div></div></td><td><div><div><p>Includes new features more often and has a shorter support period for each release.</p></div></div></td><td><div><div><p>Omni Gateway 1.9 and later</p></div><div><ul><li><p>Five months Standard Support</p></li><li><p>Three months Extended Support</p></li></ul></div><div><p>Omni Gateway 1.8 and earlier</p></div><div><ul><li><p>See <a href="https://www.salesforce.com/content/dam/web/en_us/www/documents/legal/Agreements/versioning-back-support-policy.pdf">MuleSoft Support Policy</a>.</p></li></ul></div></div></td></tr><tr><td><div><div><p><strong>LTS</strong></p></div></div></td><td><div><div><p>Once a year</p></div><div><ul><li><p>February</p></li></ul></div></div></td><td><div><div><p>Bundles new features in an annual release and has a longer support period for each release.</p></div></div></td><td><div><div><p>Omni Gateway 1.9 and later</p></div><div><ul><li><p>Eighteen months Standard Support</p></li><li><p>Six months Extended Support</p></li></ul></div><div><p>Omni Gateway 1.8 and earlier</p></div><div><ul><li><p>See <a href="https://www.salesforce.com/content/dam/web/en_us/www/documents/legal/Agreements/versioning-back-support-policy.pdf">MuleSoft Support Policy</a>.</p></li></ul></div></div></td></tr></tbody></table>

> [!NOTE] Release dates are subject to change due to product needs.

For detailed information and support timeframes for Omni Gateway 1.8 and earlier, see the
[MuleSoft Support Policy](https://www.salesforce.com/content/dam/web/en_us/www/documents/legal/Agreements/versioning-back-support-policy.pdf).

## Omni Gateway Version Support

<table><colgroup><col> <col> <col> <col></colgroup><thead><tr><th>Omni Gateway Version</th><th>Release Date</th><th>End of Standard Support</th><th>End of Extended Support</th></tr></thead><tbody><tr><td><div><div><p>1.15.0 Edge</p></div></div></td><td><div><div><p>November 18, 2026</p></div></div></td><td><div><div><p>April 18, 2027</p></div></div></td><td><div><div><p>July 18, 2027</p></div></div></td></tr><tr><td><div><div><p>1.14.0 Edge</p></div></div></td><td><div><div><p>August 27, 2026</p></div></div></td><td><div><div><p>January 27, 2027</p></div></div></td><td><div><div><p>April 27, 2027</p></div></div></td></tr><tr><td><div><div><p>1.13.0 Edge</p></div></div></td><td><div><div><p>May 11, 2026</p></div></div></td><td><div><div><p>October 11, 2026</p></div></div></td><td><div><div><p>January 11, 2027</p></div></div></td></tr><tr><td><div><div><p>1.12.0 LTS</p></div></div></td><td><div><div><p>February 25, 2026</p></div></div></td><td><div><div><p>August 25, 2027</p></div></div></td><td><div><div><p>February 25, 2028</p></div></div></td></tr><tr><td><div><div><p>1.11.0 Edge</p></div></div></td><td><div><div><p>October 15, 2025</p></div></div></td><td><div><div><p>March 15, 2026</p></div></div></td><td><div><div><p>June 15, 2026</p></div></div></td></tr><tr><td><div><div><p>1.10.0 Edge</p></div></div></td><td><div><div><p>June 27, 2025</p></div></div></td><td><div><div><p>November 27, 2025</p></div></div></td><td><div><div><p>February 27, 2026</p></div></div></td></tr><tr><td><div><div><p>1.9.0 LTS</p></div></div></td><td><div><div><p>March 18, 2025</p></div></div></td><td><div><div><p>September 18, 2026</p></div></div></td><td><div><div><p>March 18, 2027</p></div></div></td></tr></tbody></table>

## Deployment Models and Lifecycle Management

Omni Gateway lifecycle management varies depending on the release channel and the type of gateway.
Managed Omni Gateway instances are auto-upgraded regularly, and any available patches are applied
once a month. Self-managed gateways are never patched or upgraded automatically.

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Action</th><th>Managed Gateway</th><th>Self-Managed Gateway</th></tr></thead><tbody><tr><td><div><div><p>Auto-upgrade</p></div></div></td><td><div><div><p>Managed Gateways are auto-upgraded to the latest minor version within their respective channels (Edge or LTS).</p></div><div><ul><li><p>Edge: Three times per year</p></li><li><p>LTS: Once a year</p></li></ul></div></div></td><td><div><div><p>No auto-upgrade capabilities</p></div></div></td></tr><tr><td><div><div><p>Patches</p></div></div></td><td><div><div><p>Monthly auto-patching</p></div></div></td><td><div><div><p>Available for Omni Gateway versions that are within the support period for their respective channels (Edge or LTS).</p></div></div></td></tr><tr><td><div><div><p>Self-upgrade</p></div></div></td><td><div><div><p>You can manually upgrade to the latest version that matches your release channel (Edge or LTS) before the scheduled automatic upgrade.</p></div></div></td><td><div><div><p>Always available</p></div></div></td></tr><tr><td><div><div><p>Rollback</p></div></div></td><td><div><div><p>You can revert to the previous version if it’s still within the release channel support period.</p></div></div></td><td><div><div><p>Available to the previously used version</p></div></div></td></tr><tr><td><div><div><p>Restart</p></div></div></td><td><div><div><p>Always</p></div></div></td><td><div><div><p>Until End of Extended Support</p></div></div></td></tr><tr><td><div><div><p>Keep running</p></div></div></td><td><div><div><p>Always</p></div></div></td><td><div><div><p>Until End of Extended Support</p></div></div></td></tr><tr><td><div><div><p>Supportability</p></div></div></td><td><div><div><p>Standard Support (auto-upgrade ensures that managed gateways are always on the latest Edge or LTS version).</p></div></div></td><td><div><div><p>Until End of Extended Support. See the <a href="https://www.salesforce.com/content/dam/web/en_us/www/documents/legal/Agreements/versioning-back-support-policy.pdf">MuleSoft Support Policy</a> for more information.</p></div></div></td></tr></tbody></table>

For information on patching, upgrading, rolling back, or deleting a gateway, see
[Maintaining an Omni Gateway](https://docs.mulesoft.com/gateway/latest/gateway-maintain).
