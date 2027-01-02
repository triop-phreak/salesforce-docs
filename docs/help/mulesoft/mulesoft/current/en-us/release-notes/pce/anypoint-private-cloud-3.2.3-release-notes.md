---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3a7f62a7e55418c719b83e8803b98a6ea5964a9307ef5b9c353b377bcbad10c0
title: Anypoint Platform Private Cloud Edition 3.2.3 Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/pce/anypoint-private-cloud-3.2.3-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/pce/anypoint-private-cloud-3.2.3-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 781c4db555fd0f91f8ca27b9a086c675a2e29d3888eb44e91462ed7906011a35
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# Anypoint Platform Private Cloud Edition 3.2.3 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

These release notes describe updates to Anypoint Platform Private Cloud Edition.

## March 1, 2024

## What’s New

- This version of Anypoint Platform Private Cloud Edition (Anypoint Platform PCE) contains security
  and vulnerability fixes.

- This release adds support for RHEL 8.9, 8.10, 9.0, 9.2, and 9.3.

## Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Compatibility with</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>* 3.9.x and 4.1.x with Java 8</p><p>* 4.2.x, 4.3.0, 4.4.0, and 4.5.0 with Java 8 and 11</p><p>* 4.6.0 with Java 8 and 11</p></td></tr><tr><td><p>Anypoint Runtime Manager Agent</p></td><td><p>1.7 through 1.9.x, 2.1.x and later</p></td></tr><tr><td><p>Anypoint Studio</p></td><td><p>7.15 and later</p></td></tr><tr><td><p>Infrastructure</p></td><td><p>* VMWare</p><p>* Bare metal</p><p>* Amazon Web Services</p></td></tr></tbody></table>

## Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Pithos CPU and memory resources limit is increased.</p></td><td><p>W-14331382</p></td></tr><tr><td><p>Cassandra is bumped to 4.0.11.</p></td><td><p>W-14497055</p></td></tr><tr><td><p>Periods in usernames for LDAP-sourced accounts are now allowed.</p></td><td><p>W-14288980</p></td></tr><tr><td><p>NPM start-up errors no longer occur in many services.</p></td><td><p>W-14601803</p></td></tr><tr><td><p>Didactic issues no longer occur in Access Management.</p></td><td><p>W-14628545</p></td></tr><tr><td><p>PCE 3.2.2 install and upgrade no longer fails.</p></td><td><p>W-15132469</p></td></tr><tr><td><p>Gravity no longer displays alerts if they are <code>info</code> level only.</p></td><td><p>W-14989671</p></td></tr></tbody></table>

## Known Issues

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Known Issue</th><th>Workaround</th><th>ID</th></tr></thead><tbody><tr><td><p>When you add dependencies to a project in Studio, Studio does not display available modules from Exchange.</p></td><td><p>To see available modules, search directly from Exchange.</p></td><td><p>AOP-3771</p></td></tr><tr><td><p>Organization names cannot start with <code>api</code>.</p></td><td><p>This is a known issue that affects API Manager functionality. Do not start organization names with <code>api</code>.</p></td><td><p>N/A</p></td></tr><tr><td><p>Upgrades from 3.2 versions with AMV Add-on get stuck waiting for <code>dias-prov-k8s-am-influxdb-comp-data</code> pods to come up</p></td><td><p>Rollback <code>dias-prov-k8s-am-influxdb-comp-data</code> helm release to unblock pods in <em>Pending</em> status.</p></td><td><p>W-15346023</p></td></tr></tbody></table>

## Upgrade

Upgrades are supported from PCE 3.1.x.

## See Also

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Troubleshoot NFS Errors](https://docs.mulesoft.com/private-cloud/3.2/troubleshoot-nfs)

- [Known Issues](https://help.salesforce.com/s/issues)
