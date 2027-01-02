---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 171b954f57fec7871bb3efb9094e1116625215d9338cb8f7af552c92633be040
title: Anypoint Platform Private Cloud Edition 3.2.4 Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/pce/anypoint-private-cloud-3.2.4-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/pce/anypoint-private-cloud-3.2.4-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 64ae65c6a2fde794c085d716cfb2658324b8fbabd992ec310f0601eb844b4517
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Anypoint Platform Private Cloud Edition 3.2.4 Release Notes

These release notes describe updates to Anypoint Platform Private Cloud Edition.

## [](#january-30-2025)January 30, 2025

## What’s New

- This version of Anypoint Platform Private Cloud Edition (Anypoint Platform PCE) contains security and vulnerability fixes.
- This release adds support for RHEL 9.2, 9.3, 9.4, and 9.5.

## Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Compatibility with</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule runtime engine</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">* 3.9.x and 4.1.x with Java 8
* 4.2.x, 4.3.0, 4.4.0, and 4.5.0 with Java 8 and 11
* 4.6.0 with Java 8 and 11</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Runtime Manager Agent</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.7 through 1.9.x, 2.1.x and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Studio</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">7.15 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Infrastructure</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">* VMWare
* Bare metal
* Amazon Web Services</p></td>
</tr>
</tbody>
</table>

## Fixed Issues

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Security vulnerabilities are fixed.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-16837891, W-16838272, W-17250684</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Updated PSP for services deployed for STIG requirements.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-16556295</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Updated PSP for services defined in the core-paas-namespaces service for STIG requirements.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-16574008</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Alerts are no longer missing for API manager.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-16912884</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OIDC redirect URL for Identity Client Registration is no longer incorrect in Anypoint Platform PCE.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-16735355</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Multiple external IDPs now work correctly in Anypoint Platform PCE.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-16848460</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The option to configure a SMTP server is no longer missing in Access Management.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-17589581</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Services now appear correctly in the Access Management UI.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-17589622</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The LDAP login no longer returns an invalid response type.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-16784075</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform PCE cluster creation no longer fails if AMV is enabled.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-17555281</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The backup process now backs up more than 1000 files per bucket.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-15461160</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">You can now disable DNS configuration updates in the Anypoint Platform PCE UI.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-16656021</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API manager proxy no longer fails with error code 503 for proxy application deployments.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-16610874</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The change_owner.js is no longer missing from the authentication-server image in Access Management.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-17417832</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">You can now add properties correctly in apps deployed with a hybrid server.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-16407330</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">You can now create identity providers correctly in the Access Management UI.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12169648, W-12074377</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The error 500 no longer occurs while creating a project type in Design Center.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-16952001</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">You can now access Runtime Manager correctly from Access Management.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-17610679</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The Create error no longer occurs for a 7-node cluster with the latest installer.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-17600311, W-17606442</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">You can now import a dependency correctly from exchange.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11676181</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">You can now create asyncAPI correctly in Design Center.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12061692</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">A newly created user no longer experiences "Session has Expired" when accessing Design Center.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12065654</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Environments now display correctly in Access Management following a new installation. Additionally, the creation of a new team also functions properly.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12063059</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Design Center Import no longer returns 500 Internal Server error.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11890588</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">An unsupported field schema exception no longer occurs while adding a policy in the API Manager UI.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11741358</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Deploying an application in Runtime Manager no longer returns a blank page with the message NotAuthrorizedException.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11983041</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">When deploying an application in Runtime Manager, the UI displays the correct <strong>Deploy</strong> button.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11603890</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Policies are now applied correctly to an application.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-17672003</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Upgrade paths to Anypoint Platform 3.2.4 now works correctly.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-17656610</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">There is no longer mismatch in replica counts for services for Anypoint Platform 3.2.4.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-17591099</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OPS center login now works correctly for 7-node cluster with AMV enabled.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-17591099</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OPS center access now works correctly.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12058486</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Alert based emails are now triggered correctly.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-16572559</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">You can now close correctly the actions window for a server group or cluster.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11613216</p></td>
</tr>
</tbody>
</table>

## Upgrade

Upgrades are supported from PCE 3.1.x.

## [](#see-also)See Also

- [NFS エラーのトラブルシューティング](https://docs.mulesoft.com/jp/private-cloud/3.2/troubleshoot-nfs)
- [Known Issues](https://help.salesforce.com/s/issues)
- [Salesforce Help](https://help.salesforce.com)
- [MuleSoft Services](https://www.mulesoft.com/support-and-services)