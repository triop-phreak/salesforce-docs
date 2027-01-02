---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: fe38bf321d438efbc13fefc00246365034cfb414e4ddb92bff068148ebd0dcb6
title: Anypoint Runtime Fabric Install Scripts Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/runtime-fabric/runtime-fabric-install-scripts-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/runtime-fabric/runtime-fabric-install-scripts-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d09ccf91f62f39c671ccce60bbd3d5aa584ac249f69e887535127ba6226be2f9
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
keywords: release notes, runtime fabric, runtimefabric, fabric, rtf, install-scripts
---

# Anypoint Runtime Fabric Install Scripts Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

These are the release notes for the Runtime Fabric install scripts (`rtf-install-scripts`). You use
the install scripts to provision a new Runtime Fabric on VMs/Bare Metal.

## 20230621-7ebe87c

**July 17, 2023**

### What’s New

- The Runtime Fabric install script is updated to use the new `rtfctl` appliance binary.

### What’s New

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>Issue</th></tr></thead><tbody><tr><td><div><div><p>Subnets creation no longer fail if VPC CIDR (Virtual Private Clouds Classless Inter-Domain Routing) block has a prefix higher than 16.</p></div></div></td><td><div><div><p>W-10631575</p></div></div></td></tr></tbody></table>

## 20220811-0e8a332

**August 29, 2022**

### What’s New

- This release adds the `ClusterName` tag to identify a cluster by its name.

### What’s New

<table><colgroup><col> <col></colgroup><thead><tr><th>Description</th><th>Issue</th></tr></thead><tbody><tr><td><div><div><p>The install scripts now automatically installs the <code>net-tools</code> package if it’s absent when installing on machines running Ubuntu 20.04.</p></div></div></td><td><div><div><p>W-11588493</p></div></div></td></tr></tbody></table>

## 20220310-0094759

**March 31, 2022**

### What’s New

- During installation, you can now set an optional variable, `RTF_PRIVATE_INTERFACE`, to allow
  private IP addresses to be discovered from the network interface.

## 20220112-f8b0e44

**January 19, 2022**

### What’s New

- Added support for RHEL/CentOS 8.4 using installer version 1.1.1636064094-8b70d2d or later.

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Description</th><th>Issue</th></tr></thead><tbody><tr><td><p>The install script now supports spaces in tags.</p></td><td><p>SE-22511</p></td></tr><tr><td><p>The install script no longer attempts to add nodes if the cluster is not in an "active" state.</p></td><td><p>SE-22610</p></td></tr><tr><td><p>The install script no longer runs <code>lvextend</code> on non-logical volumes.</p></td><td><p>SE-22553</p></td></tr></tbody></table>

### Known Issues

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Known Issue</th><th>Workaround</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>For RHEL/CentOS 8.4, the install scripts disable the Network Mangager Cloud Setup (<code>nm-cloud-setup</code>) service.</p></div></div></td><td><div><div><p>If you’re upgrading your node operating systems from RHEL/CentOS 8.3 to 8.4, you must disable the <code>nm-cloud-setup</code> service before upgrading or installing Runtime Fabric with the latest install scripts. To disable <code>nm-cloud-setup</code>, run the following on each node:</p></div><div><div><pre>cat &gt; disable_nm_cloud.sh &lt;&lt; 'EOF'
#!/bin/bash

function perform_os_specific_operations() { set +e if [[ "$ID_LIKE" == *"fedora"* ]] &amp;&amp;
[[ $VERSION_ID == 8.4 ]]; then echo "Disabling nm-cloud-setup service on RHEL 8.4" systemctl disable
nm-cloud-setup.service nm-cloud-setup.timer systemctl stop nm-cloud-setup.service
nm-cloud-setup.timer echo "Removing ip rule prio 30400 on RHEL 8.4" ip rule del prio 30400 if
[[ -d "/etc/systemd/system/nm-cloud-setup.service.d" ]]; then rm -rf
/etc/systemd/system/nm-cloud-setup.service.d fi echo "Restarting NetworkManager.service on RHEL 8.4"
systemctl restart NetworkManager.service fi set -e } source /etc/os-release
perform_os_specific_operations EOF

sudo chmod +x ./disable_nm_cloud.sh sudo
./disable_nm_cloud.sh</pre></div></div></div></td><td><div><div><p>N/A</p></div></div></td></tr></tbody></table>

## 20210826-d2dad4d

**August 27, 2021**

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Description</th><th>Issue</th></tr></thead><tbody><tr><td><p>Appliance upgrades now install iptables on all nodes if that functionality is not already installed.</p></td><td><p>SE-21995</p></td></tr><tr><td><p>Appliance upgrades disable firewalld and add the corresponding iptables rules across all nodes.</p></td><td><p>SE-22018</p></td></tr></tbody></table>

## 20210709-b48dec6

**July 14, 2021**

### What’s New

- Added support for Ubuntu 18.04 using installer version 1.1.1625094374-7058b20 or later.

- Removed support for firewalld and added support for iptables on RHEL/Centos 8.x .

- Removed the Terraform variable `internal_interface` from the AWS install scripts.

This release includes the following fixed issues:

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>Description</th></tr></thead><tbody><tr><td><p>SE-21706</p></td><td><p>Install scripts for Azure no longer fail with an "`opt` does not exist" error on RHEL and CentOS 8.x versions.</p></td></tr></tbody></table>

## 20210430-318d1a9

**April 30, 2021**

### What’s New

- Added the Terraform variable `block-aws-metadata-svc`, which allows or blocks access to the AWS
  Instance Metadata Service (IMDS).

- The Terraform variable `disable_selinux` now has a default value of `true`.

## 20210129-4a7f3c6

**February 1, 2021**

### What’s New

- Added the Terraform variable `disable_selinux`, which disables SELinux on the host operating
  system during installation.

## 20200720-3c88ca5

**July 22, 2020**

### What’s New

- Runtime Fabric now supports RHEL only with Logical Volume Manager (LVM) on Azure Bare Metal.
  Non-LVM instances of RHEL on Azure Bare Metal are not supported.

## See Also

- [Troubleshooting Runtime Fabric with RTFCTL](https://docs.mulesoft.com/runtime-fabric/latest/troubleshoot-rtf-rtfctl)

- [Known Issues](https://help.salesforce.com/s/issues)
