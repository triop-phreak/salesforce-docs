---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0b1499c7e60ba2fc84957c4fef06df8c1c5f03ce5fa9a0b82f614e4bb2af059e
title: Troubleshoot Migration Issues
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/cloudhub-2/ch2-migration-troubleshoot.md
canonical_url: https://docs.mulesoft.com/cloudhub-2/ch2-migration-troubleshoot
source_site: docs.mulesoft.com
content_type: documentation
content_hash: aa90180aaa224f23d47fe93ddc106229a06fffe7dee440262f4fc757ebd7b98a
description: MuleSoft Documentation Site
products:
  - CloudHub 2.0
latest: true
---
---
product: CloudHub 2.0
---

# Troubleshoot Migration Issues

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Diagnose and resolve traffic switching, certificate, connectivity, app, VPC upgrade, and deployment
issues encountered during CloudHub to CloudHub 2.0 migration.

## Traffic Switching Issues

Resolve 502 errors, traffic-switching percentage failures, and DLB configuration problems during
cutover.

### 502 Bad Gateway During Traffic Switch

Several distinct issues can cause a 502 error during or after traffic switching.

- TLS protocol incompatibility: The DLB requires TLS 1.2 or higher as the upstream protocol when
  routing to CloudHub 2.0 apps. If configured with only TLS 1.1, traffic switching to CloudHub 2.0
  fails with a 502 error. Incorrect ingress endpoint selection can also cause 404 errors after
  resolving the TLS issue.

- Stale backend IP after a redeploy: CloudHub 2.0 Edge Ingress can briefly route to a replica’s
  previous (now-terminated) ClusterIP after a redeploy, causing connect timeouts and intermittent
  502s until ingress routing refreshes.

- Path-rewrite trailing slash: Ingress path rewrite can append an unexpected trailing slash on an
  exact-prefix match, breaking APIkit routing and returning a 502.

- Listener bound to the wrong interface: If the app’s HTTP listener is bound to `127.0.0.1` instead
  of `0.0.0.0`, the ingress controller can’t reach it, which surfaces as a 502.

- Duplicate vanity domain paths: Two or more apps in the same private space sharing the same vanity
  domain and path cause ambiguous routing and intermittent 502s.

To troubleshoot the TLS cause.

1.  In **Runtime Manager**, select **CloudHub** > **Load Balancers**.

2.  Select your DLB and review the **Upstream TLS** settings.

3.  Verify that **TLS 1.2 or higher** is enabled (it can be added alongside TLS 1.1).

4.  In your CloudHub 2.0 application, go to the **Ingress** tab and select the correct DLB endpoint
    from the dropdown.

5.  Verify that the endpoint mapping matches your DLB vanity domain configuration.

For more information, see
[KA 005315578](https://help.salesforce.com/s/articleView?id=005315578&type=1) and
[KA 005305510](https://help.salesforce.com/s/articleView?id=005305510&type=1) (duplicate vanity
domain paths).

### Failed to Update Traffic Switching Percentage

Missing permissions, incorrect application configuration, or certificate migration issues can
prevent the traffic switching percentage from being updated.

To troubleshoot this issue.

1.  Verify that the user has the **CloudHub Network Administrator** permission.

2.  Verify that both CloudHub 1.0 and CloudHub 2.0 applications are deployed and running.

3.  Verify that the CloudHub 2.0 application’s HTTP Listener is listening on port 8081.

4.  Enable Last-Mile Security only when your application has a TLS context.

5.  If migrating with a DLB, go to **Runtime Manager** > **Private Spaces** > your private space >
    **Domains & TLS** and verify that the DLB certificate was migrated. If it’s missing, upload it
    and create a TLS context.

> [!NOTE] The DLB requires a full chain (intermediate and root certificates). For the private space,
> split intermediate and root certificates into a single file and upload as **CA Path Certificate**.

For more information, see
[KA 005321445](https://help.salesforce.com/s/articleView?id=005321445&type=1).

## Certificate and TLS Issues

Diagnose missing DLB certificates and TLS handshake failures after upgrading to a private space.

### Missing DLB Certificates Post-Upgrade

The VPC upgrade tool migrates DLB configurations on a best-effort basis. Due to architectural
differences between the DLB and CloudHub 2.0 ingress controller, automated certificate migration
isn’t guaranteed.

To troubleshoot this issue.

1.  In **Runtime Manager**, go to your private space > **Domains & TLS** tab.

2.  Manually upload your server certificates and private keys.

3.  Verify that all Subject Alternative Names (SANs) for vanity domains are correctly listed.

4.  Create TLS contexts for each vanity domain.

> [!NOTE] Split intermediate and root certificates into a separate file and upload as the **CA Path
> Certificate**.

For more information, see
[KA 005237268](https://help.salesforce.com/s/articleView?id=005237268&type=1).

### TLS Handshake Failure

The ingress load balancer doesn’t use the certificates, or the certificates use incompatible TLS 1.1
ciphers.

To troubleshoot this issue.

1.  Upload certificates to the ingress load balancer in the private space’s **Domains & TLS** tab.

2.  Verify that no TLS 1.1-only ciphers are in use.

    - `ECDHE-ECDSA-AES128-SHA1`

    - `ECDHE-ECDSA-AES256-SHA1`

    - `ECDHE-RSA-AES128-SHA1`

    - `ECDHE-RSA-AES256-SHA1`

3.  If these ciphers are present, reissue certificates with TLS 1.2+ compatible ciphers.

## Connectivity Issues

Use this table to resolve connection, firewall, and DNS issues between CloudHub, CloudHub 2.0, and
on-premises systems.

<table><colgroup><col> <col> <col> <col></colgroup><thead><tr><th>Symptom</th><th>Likely Cause</th><th>Resolution</th><th>Reference</th></tr></thead><tbody><tr><td><p>CloudHub 2.0 application can’t connect to CloudHub application</p></td><td><p>DLB allowlist missing infrastructure CIDR ranges.</p></td><td><p>Add these CIDR ranges to the DLB allowlist: <code>100.64.0.0/16</code>, <code>100.66.0.0/16</code>, <code>100.67.0.0/16</code>, <code>100.68.0.0/16</code>.</p></td><td><p><a href="https://docs.mulesoft.com/cloudhub-2/ch2-migration-infrastructure-vpc-upgrade">Upgrade a VPC to a Private Space</a></p></td></tr><tr><td><p>CloudHub 2.0 application can’t connect to another CloudHub 2.0 application</p></td><td><p>Incorrect private space firewall rules or missing internal network configuration.</p></td><td><p>Add an ingress rule allowing traffic from the local private network. Verify domain configuration.</p></td><td></td></tr><tr><td><p>Connection refused from on-premises</p></td><td><p>Firewall rules not migrated correctly to the private space.</p></td><td><p>Check firewall rules in the private space. Verify VPN and transit gateway routing tables.</p></td><td></td></tr><tr><td><p>DNS not resolving</p></td><td><p>DNS CNAME not updated to point to CloudHub 2.0 endpoints.</p></td><td><p>Update the DNS CNAME to point to the ingress load balancer endpoint.</p></td><td></td></tr></tbody></table>

## Application Issues

Use this table to resolve deployment, property, scheduler, and performance issues in migrated
applications.

<table><colgroup><col> <col> <col> <col></colgroup><thead><tr><th>Symptom</th><th>Likely Cause</th><th>Resolution</th><th>Reference</th></tr></thead><tbody><tr><td><p>Application doesn’t start</p></td><td><p>Incompatible runtime version, or the runtime is past end of support.</p></td><td><p>Deploy on a currently supported LTS or Edge runtime. If the deployment fails with <code>Runtime Version not supported for this target</code>, the runtime is past end of support or blocked (Mule 4.3.0 deploys are blocked on CloudHub 2.0).</p></td><td></td></tr><tr><td><p>Application properties missing</p></td><td><p>Secure properties not re-entered during migration.</p></td><td><p>Re-enter all secure property values in the CloudHub 2.0 deployment settings.</p></td><td></td></tr><tr><td><p>Scheduler not firing, or firing on every replica (duplicate executions)</p></td><td><p>Clustering isn’t enabled. Without clustering, every replica runs the schedule independently, which causes duplicate executions; a timezone or configuration difference can also prevent a schedule from firing.</p></td><td><p>Enable clustering so only the primary replica runs the schedule. Review scheduler component configuration for CloudHub 2.0 compatibility. See <a href="https://docs.mulesoft.com/cloudhub-2/ch2-manage-schedules">Managing App Schedules</a>.</p></td><td></td></tr><tr><td><p>High latency after migration</p></td><td><p>Replica size under-provisioned.</p></td><td><p>Increase replica size or count. Compare with original CloudHub worker sizing.</p></td><td></td></tr></tbody></table>

### Oracle Stored Procedure Dropping Connections After 8 Minutes

After migrating to CloudHub 2.0, long-running stored procedure calls can terminate without an error
after about 8 minutes. An intermediate network component (load balancer, NAT gateway, or firewall)
drops idle TCP connections without application-level error reporting.

To troubleshoot this issue.

- Option 1: Set JVM argument `oracle.net.keepAlive=true` in Mule Runtime through Runtime Manager
  properties.

- Option 2: Use a Generic connection in Database Connector with the keepAlive property in the JDBC
  connection URL:

  jdbc:oracle:thin:@//host:port/service?oracle.net.keepAlive=true

For more information, see
[KA 005321536](https://help.salesforce.com/s/articleView?id=005321536&type=1).

## VPC Upgrade Issues

Resolve eligibility, capacity, certificate, and deletion problems that can occur when upgrading a
VPC to a private space.

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Symptom</th><th>Likely Cause</th><th>Resolution</th></tr></thead><tbody><tr><td><p>Upgrade tooling isn’t available on the Settings page</p></td><td><p>Application isn’t in an eligible VPC, or VPC hasn’t been upgraded yet.</p></td><td><p>Verify that the VPC meets <a href="https://docs.mulesoft.com/cloudhub-2/ch2-migration-infrastructure-vpc-upgrade#understand-eligibility">eligibility requirements</a> and has been upgraded to a private space first.</p></td></tr><tr><td><p>Upgrade fails with eligibility or capacity checks</p></td><td><p>VPC doesn’t meet eligibility requirements: ≥25% free space and 100+ available IPs per subnet; legacy VPNs configured; Direct Connect or VPC Peering in use; TLS 1.1 ciphers present; or default VPC enabled. TCP traffic is also not supported on upgraded spaces.</p></td><td><p>Verify all requirements per <a href="https://docs.mulesoft.com/cloudhub-2/ch2-migration-infrastructure-vpc-upgrade#understand-eligibility">VPC Upgrade Eligibility</a>. Migrate Direct Connect or VPC Peering to Transit Gateway or VPN first. Reissue TLS 1.1 certificates with TLS 1.2+ ciphers. If your app needs TCP, create a new private space manually instead.</p></td></tr><tr><td><p>DLB certificates missing after upgrade</p></td><td><p>TLS 1.1 ciphers present in the original certificate, or transfer failure during best-effort migration.</p></td><td><p>Re-upload certificates to the private space <strong>Domains &amp; TLS</strong> tab. If they use TLS 1.1 ciphers, then reissue the certificates. See <a href="#missing-dlb-certificates-post-upgrade">Missing DLB Certificates Post-Upgrade</a>.</p></td></tr><tr><td><p>Upgrade tooling doesn’t support default VPC</p></td><td><p>Only named VPCs can be upgraded. The default VPC isn’t eligible.</p></td><td><p>Create a new private space manually. Deploy applications directly to the new private space.</p></td></tr><tr><td><p>Private space doesn’t appear after upgrade</p></td><td><p>Upgrade is still in progress, or the upgrade failed silently.</p></td><td><p>Allow up to 30 minutes for the upgrade to complete (see <a href="https://help.salesforce.com/s/articleView?id=005389730&amp;type=1">KA 005389730</a>). If the private space still doesn’t appear, then check <strong>Runtime Manager</strong> &gt; <strong>Private Spaces</strong> and contact MuleSoft Support.</p></td></tr><tr><td><p>Can’t delete VPC after upgrade</p></td><td><p>Migration not marked complete, or environments still associated with the VPC.</p></td><td><p>Mark the migration as complete for all applications in the VPC. Dissociate all environments. See <a href="https://help.salesforce.com/s/articleView?language=en_US&amp;id=005115579&amp;type=1">KA 005115579</a>.</p></td></tr></tbody></table>

For upgrade steps, see [Upgrade a VPC to a Private Space](https://docs.mulesoft.com/cloudhub-2/ch2-migration-infrastructure-vpc-upgrade).

## Infrastructure Issues

Use this table to resolve private space, networking, DNS, and configuration problems during
infrastructure migration.

<table><colgroup><col> <col> <col> <col></colgroup><thead><tr><th>Symptom</th><th>Likely Cause</th><th>Resolution</th><th>Reference</th></tr></thead><tbody><tr><td><p>CIDR block conflict during private space creation</p></td><td><p>CIDR block overlaps with existing on-premises or cloud networks.</p></td><td><p>Choose a non-overlapping CIDR block. Review existing allocations before creating.</p></td><td><p><a href="https://docs.mulesoft.com/cloudhub-2/ch2-migration-infrastructure-new-space">Create a New Private Space Manually</a></p></td></tr><tr><td><p>VPN tunnel not establishing to new private space</p></td><td><p>Routing tables or security group configurations not updated for new private space.</p></td><td><p>Verify routing tables. Confirm VPN configuration matches private space network settings.</p></td><td><p><a href="https://docs.mulesoft.com/cloudhub-2/ch2-migration-infrastructure-new-space#step-4-establish-network-connectivity">Establish Network Connectivity</a></p></td></tr><tr><td><p>Missing DLB certificates post-upgrade</p></td><td><p>TLS 1.1 cipher incompatibility or transfer failure during upgrade.</p></td><td><p>Re-upload certificates to private space. Validate supported ciphers.</p></td><td><p><a href="#missing-dlb-certificates-post-upgrade">Missing DLB Certificates Post-Upgrade</a></p></td></tr><tr><td><p>Firewall rules not migrated correctly</p></td><td><p>Ports other than 80, 443, and 30500–32500 are dropped during migration.</p></td><td><p>Manually recreate dropped firewall rules in the private space.</p></td><td><p><a href="https://docs.mulesoft.com/cloudhub-2/ps-config-fw-rules">Configuring Firewall Rules to Manage Traffic to and from a Private Space</a></p></td></tr><tr><td><p>Cannot upgrade default VPC</p></td><td><p>Upgrade tooling doesn’t support default VPC.</p></td><td><p>Disable the default VPC configuration before proceeding with the upgrade.</p></td><td><p><a href="https://docs.mulesoft.com/cloudhub-2/ch2-migration-infrastructure-vpc-upgrade#step-2-review-environment-association">Review Environment Association</a></p></td></tr><tr><td><p>Can’t delete VPC after migration</p></td><td><p>Migration not marked complete, or environment still associated.</p></td><td><p>Mark upgrade complete in Runtime Manager. Verify that no environments are associated.</p></td><td><p><a href="https://help.salesforce.com/s/articleView?language=en_US&amp;id=005115579&amp;type=1">KA 005115579</a></p></td></tr><tr><td><p>Application doesn’t start on CloudHub 2.0</p></td><td><p>Incompatible Mule runtime version. Mule 4.3.0 deploys are blocked on CloudHub 2.0, and runtimes past end of support are rejected with <code>Runtime Version not supported for this target</code>.</p></td><td><p>Deploy on a currently supported LTS or Edge runtime and rebuild the JAR. Verify <code>minMuleVersion</code> in <code>mule-artifact.json</code>.</p></td><td><p><a href="https://docs.mulesoft.com/release-notes/mule-runtime/lts-edge-release-cadence">Edge and LTS Releases for Mule</a></p></td></tr><tr><td><p>Connection refused from on-premises systems</p></td><td><p>Private space firewall rules don’t allow egress to on-premises destinations, or transit gateway/VPN routing not configured.</p></td><td><p>Add egress firewall rules for the on-premises CIDR range. Verify that the transit gateway attachment or VPN tunnel is active and that routing tables include the destination.</p></td><td><p><a href="https://docs.mulesoft.com/cloudhub-2/ps-config-fw-rules">Configuring Firewall Rules to Manage Traffic to and from a Private Space</a></p></td></tr><tr><td><p>TLS handshake failure</p></td><td><p>Certificates not uploaded to the private space TLS context, or TLS 1.1 ciphers in use.</p></td><td><p>Upload certificates to the private space <strong>Domains &amp; TLS</strong> tab. Verify that all certificates use TLS 1.2 or higher compatible ciphers.</p></td><td><p><a href="https://docs.mulesoft.com/cloudhub-2/ps-config-domains">Configuring Domains and Certificates (TLS Context) for a Private Space</a></p></td></tr><tr><td><p>Application properties missing after migration</p></td><td><p>Secure properties aren’t carried over automatically. Copied properties require at least one edit to persist.</p></td><td><p>Re-enter all secure property values in the CloudHub 2.0 application settings. Edit or add at least one property to persist all copied properties.</p></td><td><p><a href="https://docs.mulesoft.com/cloudhub-2/ch2-migration-apps#application-properties">Application Properties</a></p></td></tr><tr><td><p>DNS not resolving for CloudHub 2.0 application</p></td><td><p>DNS CNAME not updated to point to the CloudHub 2.0 ingress endpoint.</p></td><td><p>Update the DNS CNAME to point to the private space’s ingress endpoint, not the application’s own URL: <code>&lt;space-id&gt;.&lt;region&gt;.cloudhub.io</code> for public access, or <code>internal-&lt;space-id&gt;.&lt;region&gt;.cloudhub.io</code> for internal access (where the region code varies by control plane, for example <code>usa-e1</code> for US or <code>deu-c1.n</code> for EU Germany).</p></td><td><p><a href="https://docs.mulesoft.com/cloudhub-2/ch2-networking-guide">CloudHub 2.0 Networking Architecture</a></p></td></tr><tr><td><p>High latency after migration</p></td><td><p>Replica size under-provisioned compared to original CloudHub worker size.</p></td><td><p>Increase replica vCore size or replica count. Compare original worker sizing to current replica allocation using the vCore equivalency table.</p></td><td><p><a href="https://docs.mulesoft.com/cloudhub-2/ch2-architecture#cloudhub-2-replicas">CloudHub 2.0 Replicas</a></p></td></tr><tr><td><p>Scheduler not firing, or firing on every replica (duplicate executions)</p></td><td><p>Clustering determines scheduler behavior. With clustering enabled, only the primary replica runs the scheduler; clustering itself remains active-active, but schedulers and polling sources are primary-only. Without clustering, every replica runs the schedule independently, causing duplicate executions.</p></td><td><p>Enable clustering to avoid duplicate executions. Verify that scheduler configuration is compatible with CloudHub 2.0 clustering, and review timezone settings. See scheduler management docs for CloudHub 2.0-specific behavior.</p></td><td><p><a href="https://docs.mulesoft.com/cloudhub-2/ch2-manage-schedules">Managing App Schedules</a></p></td></tr></tbody></table>

## Connectivity Diagnostics

To diagnose connectivity issues between CloudHub platforms during migration, deploy the MuleSoft
Network Tools application to your VPC or private space. Use these tests.

- Socket test: Verify TCP connectivity between platforms (equivalent to a TCP handshake).

- DNS test: Confirm DNS resolution for DLB and ingress endpoints.

- cURL test: Validate HTTP or HTTPS endpoint accessibility end-to-end.

- Certificate test: Inspect TLS certificates presented by an endpoint.

- Cipher test: Identify which TLS ciphers a remote endpoint supports.

> [!NOTE] In CloudHub 2.0 private spaces, **Ping** isn’t supported due to security restrictions. Use
> TCP socket tests instead.

See
[How To Use Network Tools Application For Connectivity Test From CloudHub VPC (KA 001115029)](https://help.salesforce.com/s/articleView?id=001115029&type=1).

## Additional Troubleshooting Scenarios

Use this table to address deployment states, timeouts, rolling updates, static IP changes, and VPN
routing issues not covered elsewhere.

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Symptom</th><th>Likely Cause</th><th>Resolution</th></tr></thead><tbody><tr><td><p>Application deployment stuck in PENDING state, or replicas TERMINATED/RECOVERING</p></td><td><p>Insufficient cluster capacity or out-of-memory (OOM) errors at startup. The private space may not have enough available resources.</p></td><td><p>Check replica status and reason in Runtime Manager. Increase replica size or count, or reduce memory consumption in the application. Check if other applications in the private space are consuming resources.</p></td></tr><tr><td><p>"Unknown error" when deploying CH2 application after linking to CH1 app</p></td><td><p>The CH1 application was stopped before the link was fully established, causing the deployment to fail.</p></td><td><p>Keep the CH1 application STARTED until the link is complete and verified. See <a href="https://docs.mulesoft.com/cloudhub-2/ch2-migration-validate">Step 4: Validate and Switch Traffic</a> for proper sequencing.</p></td></tr><tr><td><p>504 (Gateway Timeout) errors during or after traffic switch</p></td><td><p>Client-side request takes longer than 300 seconds to send, or application takes longer than configured to respond. Read Response Timeout and max request timeout limits apply.</p></td><td><p>Verify client-side timeout is less than 300 seconds. Configure Read Response Timeout up to 3,600 seconds in the private space’s <strong>Advanced</strong> settings. For uploads or long-running processes, break requests into smaller chunks or use asynchronous patterns.</p></td></tr><tr><td><p>Brief 502 or 503 errors during PS rolling updates or patches</p></td><td><p>During scheduled monthly patches or replica rolling updates, the platform temporarily recycles infrastructure. This is expected behavior.</p></td><td><p>Schedule traffic-switching cutover to avoid monthly maintenance windows if possible. Expect brief connectivity gaps during rolling updates. Monitor and resume after infrastructure stabilizes.</p></td></tr><tr><td><p>Object Store v2 in cluster mode throws ConcurrentModificationException or persistent VM queues lost on restart</p></td><td><p>Object Store v2 or VM queues in clustered mode have known issues. VM queue storage is ephemeral and lost on redeploy or restart.</p></td><td><p>Migrate to Anypoint MQ for persistent queues and disable persistent VM queues. For Object Store, verify cluster serialization configuration. See <a href="https://docs.mulesoft.com/mule-runtime/latest/batch-processing-concept">Batch Processing</a> for CH2 batch job behavior.</p></td></tr><tr><td><p>Outbound static IP addresses changed after migration; third-party systems reject traffic</p></td><td><p>Migrated private spaces have different outbound NAT IPs than CH1 apps. Third-party allowlists weren’t updated with the new CH2 private space IPs (KI-62898).</p></td><td><p>Identify all backend systems that allowlist by source IP. Update their allowlists to include the new private space outbound IPs before switching 100% of traffic. During migration, maintain both old and new IPs in allowlists.</p></td></tr><tr><td><p>VPN connection shows "Unavailable" after migration; traffic doesn’t flow</p></td><td><p>Duplicate or overlapping static routes exist on the VPN connection after migration. These can prevent proper route advertisement.</p></td><td><p>Check VPN routing tables for duplicate or overlapping routes. Remove duplicates. If issue persists, contact MuleSoft Support with your VPN connection ID and VPC/private space IDs.</p></td></tr><tr><td><p>Ping fails from private space to on-premises or external hosts</p></td><td><p>CloudHub 2.0 private spaces don’t support ICMP (ping). The firewall or network policy may block UDP-based tests as well.</p></td><td><p>Use TCP socket tests instead of ping. Deploy the <a href="https://help.salesforce.com/s/articleView?id=001115029&amp;type=1">Network Tools</a> application to the private space and use its <strong>Socket</strong> test to verify connectivity.</p></td></tr><tr><td><p>DLB mTLS or URL-rewrite mapping rules are missing after migration</p></td><td><p>The VPC upgrade tool migrates these configurations on a best-effort basis. Some complex rules or custom configurations may not transfer automatically.</p></td><td><p>Manually recreate URL-rewrite rules as per-app path and path-rewrite settings in the <strong>Ingress</strong> tab. Reconfigure mTLS via the private space’s TLS contexts and truststores. Verify mappings match the original DLB configuration.</p></td></tr></tbody></table>

## See Also

Use these support articles for additional migration planning, traffic switching, networking, and
certificate troubleshooting guidance.

- [Planning Timelines for CloudHub Migration (KA 005237269)](https://help.salesforce.com/s/articleView?id=005237269&type=1)

- [REST API Migration Steps (KA 005228668)](https://help.salesforce.com/s/articleView?id=005228668&type=1)

- [Network Testing Tools (KA 001115029)](https://help.salesforce.com/s/articleView?id=001115029&type=1)

- [502 Bad Gateway Error When Switching Traffic (KA 005315578)](https://help.salesforce.com/s/articleView?id=005315578&type=1)

- [502 Bad Gateway Error in CloudHub 2.0 When Using Vanity Domain URL via Ingress (KA 005305510)](https://help.salesforce.com/s/articleView?id=005305510&type=1)

- [Missing DLB Certificates During Migration (KA 005237268)](https://help.salesforce.com/s/articleView?id=005237268&type=1)

- [Failed to Update Traffic Switching Percentage (KA 005321445)](https://help.salesforce.com/s/articleView?id=005321445&type=1)

- [Oracle Stored Procedure Dropping Connections (KA 005321536)](https://help.salesforce.com/s/articleView?id=005321536&type=1)

- [Migrate from CloudHub to CloudHub 2.0](https://docs.mulesoft.com/cloudhub-2/ch2-migration-overview)

- [Validate and Switch Traffic](https://docs.mulesoft.com/cloudhub-2/ch2-migration-validate)

- [Finalize and Decommission](https://docs.mulesoft.com/cloudhub-2/ch2-migration-finalize)

- [Upgrade a VPC to a Private Space](https://docs.mulesoft.com/cloudhub-2/ch2-migration-infrastructure-vpc-upgrade)

- [Configuring Firewall Rules to Manage Traffic to and from a Private Space](https://docs.mulesoft.com/cloudhub-2/ps-config-fw-rules)
