---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 187ee0b1b5bc41d0962309b0fd57db85279bbc53c0b84a027eb97f8ac7343915
title: Anypoint Runtime Fabric Install Scripts Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/runtime-fabric/runtime-fabric-install-scripts-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/runtime-fabric/runtime-fabric-install-scripts-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 59c25d53f63f57c3b96a641207a08226f9964105f66ce3d14093c5f0a3098ffa
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Anypoint Runtime Fabric Install Scripts Release Notes

These are the release notes for the Runtime Fabric install scripts (`rtf-install-scripts`). You use the install scripts to provision a new Runtime Fabric on VMs/Bare Metal.

## [](#20230621-7ebe87c)20230621-7ebe87c

**July 17, 2023**

### What’s New

- The Runtime Fabric install script is updated to use the new `rtfctl` appliance binary.

### What’s New

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">Issue</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Subnets creation no longer fail if VPC CIDR (Virtual Private Clouds Classless Inter-Domain Routing) block has a prefix higher than 16.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-10631575</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#20220811-0e8a332)20220811-0e8a332

**August 29, 2022**

### What’s New

- This release adds the `ClusterName` tag to identify a cluster by its name.

### What’s New

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Description</th>
<th class="tableblock halign-left valign-top">Issue</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The install scripts now automatically installs the <code>net-tools</code> package if it’s absent when installing on machines running Ubuntu 20.04.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11588493</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#20220310-0094759)20220310-0094759

**March 31, 2022**

### What’s New

- During installation, you can now set an optional variable, `RTF_PRIVATE_INTERFACE`, to allow private IP addresses to be discovered from the network interface.

## [](#20220112-f8b0e44)20220112-f8b0e44

**January 19, 2022**

### What’s New

- Added support for RHEL/CentOS 8.4 using installer version 1.1.1636064094-8b70d2d or later.

### Fixed Issues

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Description</th>
<th class="tableblock halign-left valign-top">Issue</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The install script now supports spaces in tags.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">SE-22511</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The install script no longer attempts to add nodes if the cluster is not in an "active" state.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">SE-22610</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The install script no longer runs <code>lvextend</code> on non-logical volumes.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">SE-22553</p></td>
</tr>
</tbody>
</table>

### Known Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 40%;">
<col style="width: 40%;">
<col style="width: 20%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Known Issue</th>
<th class="tableblock halign-left valign-top">Workaround</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>For RHEL/CentOS 8.4, the install scripts disable the Network Mangager Cloud Setup (<code>nm-cloud-setup</code>) service.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>If you’re upgrading your node operating systems from RHEL/CentOS 8.3 to 8.4, you must disable the <code>nm-cloud-setup</code> service before upgrading or installing Runtime Fabric with the latest install scripts. To disable <code>nm-cloud-setup</code>, run the following on each node:</p>
</div>
<div class="listingblock">
<div class="content">
<pre>cat &gt; disable_nm_cloud.sh &lt;&lt; 'EOF'
#!/bin/bash

function perform_os_specific_operations() {
    set +e
    if [[ "$ID_LIKE" == *"fedora"* ]] &amp;&amp; [[ $VERSION_ID == 8.4 ]]; then
        echo "Disabling nm-cloud-setup service on RHEL 8.4"
        systemctl disable nm-cloud-setup.service nm-cloud-setup.timer
        systemctl stop nm-cloud-setup.service nm-cloud-setup.timer
        echo "Removing ip rule prio 30400 on RHEL 8.4"
        ip rule del prio 30400
        if [[ -d "/etc/systemd/system/nm-cloud-setup.service.d" ]]; then
            rm -rf /etc/systemd/system/nm-cloud-setup.service.d
        fi
        echo "Restarting NetworkManager.service on RHEL 8.4"
        systemctl restart NetworkManager.service
    fi
    set -e
}
source /etc/os-release
perform_os_specific_operations
EOF

sudo chmod +x ./disable_nm_cloud.sh
sudo ./disable_nm_cloud.sh</pre>
</div>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>N/A</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#20210826-d2dad4d)20210826-d2dad4d

**August 27, 2021**

### Fixed Issues

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Description</th>
<th class="tableblock halign-left valign-top">Issue</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Appliance upgrades now install iptables on all nodes if that functionality is not already installed.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">SE-21995</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Appliance upgrades disable firewalld and add the corresponding iptables rules across all nodes.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">SE-22018</p></td>
</tr>
</tbody>
</table>

## [](#20210709-b48dec6)20210709-b48dec6

**July 14, 2021**

### What’s New

- Added support for Ubuntu 18.04 using installer version 1.1.1625094374-7058b20 or later.
- Removed support for firewalld and added support for iptables on RHEL/Centos 8.x .
- Removed the Terraform variable `internal_interface` from the AWS install scripts.

This release includes the following fixed issues:

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SE-21706</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Install scripts for Azure no longer fail with an "`opt` does not exist" error on RHEL and CentOS 8.x versions.</p></td>
</tr>
</tbody>
</table>

## [](#20210430-318d1a9)20210430-318d1a9

**April 30, 2021**

### What’s New

- Added the Terraform variable `block-aws-metadata-svc`, which allows or blocks access to the AWS Instance Metadata Service (IMDS).
- The Terraform variable `disable_selinux` now has a default value of `true`.

## [](#20210129-4a7f3c6)20210129-4a7f3c6

**February 1, 2021**

### What’s New

- Added the Terraform variable `disable_selinux`, which disables SELinux on the host operating system during installation.

## [](#20200720-3c88ca5)20200720-3c88ca5

**July 22, 2020**

### What’s New

- Runtime Fabric now supports RHEL only with Logical Volume Manager (LVM) on Azure Bare Metal. Non-LVM instances of RHEL on Azure Bare Metal are not supported.

## [](#see-also)See Also

- [Troubleshooting Runtime Fabric with RTFCTL](https://docs.mulesoft.com/runtime-fabric/latest/troubleshoot-rtf-rtfctl)
- [Known Issues](https://help.salesforce.com/s/issues)