---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 2d192e1c33b06e132107fc5ef5a1e6534f296f2c1fe5104cf93393214134bc68
title: Anypoint Platform PCE Prerequisites
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/private-cloud/3.2/install-checklist.md
canonical_url: https://docs.mulesoft.com/private-cloud/3.2/install-checklist
source_site: docs.mulesoft.com
content_type: documentation
content_hash: bac987c5fb0dece1e8348a5023110a9a1c997e6000ed3a1166e30e782e138e8f
description: MuleSoft Documentation Site
products:
  - Anypoint Platform Private Cloud Edition
release: "3.2"
latest: false
---
---
product: Anypoint Platform Private Cloud Edition
version: 3.2
---

# Anypoint Platform PCE Prerequisites

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Before you install Anypoint Platform Private Cloud Edition (Anypoint Platform PCE):

- Your organization’s operations, networking, and security teams must review the listed
  infrastructure prerequisites, including Amazon Web Services (if applicable), hardware, software,
  network, and NFS, and verify successful completion of all prerequisites listed in this topic. If
  needed, contact your MuleSoft representative for assistance.

  All prerequisites apply to all [Supported Environments](https://docs.mulesoft.com/private-cloud/3.2/prereq-platform#supported-environments).

- Knowledge in the following areas is required:

  - Linux system commands.

  - Working in Linux with root access. Installation requires root access (permission to run the
    `sudo` command) on all servers in your environment.

  - Working with Terraform. This is only required if your environment includes AWS.

  - Remote connection mechanisms, such as SSL and SSH.

> [!WARNING] You must contact MuleSoft Professional Services prior to installation. MuleSoft
> professional services must be involved with your installation.
>
> Installing Anypoint Platform PCE requires specific versions of operating systems, NFS, and other
> software. Most issues experienced with Anypoint Platform PCE occur because the required
> environment was not set up prior to installing or upgrading. For example, the following situations
> cause known problems:
>
> - Using your own AWS images when using AWS.
>
> - Using existing provisioning processes that install specific versions of RHEL, Docker, or other
>   software that Anypoint Platform PCE does not support.

## Environment Prerequisites

<table><caption>Table 1. Prerequisite Environment-Related Tasks</caption> <colgroup><col></colgroup><thead><tr><th>Task Description</th></tr></thead><tbody><tr><td><div><div><p><a href="https://docs.mulesoft.com/private-cloud/3.2/prereq-platform">Verify Your Environment Is Supported</a></p></div></div></td></tr><tr><td><div><div><p>If you are using AWS, <a href="https://docs.mulesoft.com/private-cloud/3.2/prereq-aws-terraform">Provision Amazon Web Services (AWS) Prerequisites</a>.</p></div></div></td></tr></tbody></table>

## Hardware Prerequisites

Refer to [Hardware Prerequisites](https://docs.mulesoft.com/private-cloud/3.2/prereq-hardware) for additional details and instructions for the
following tasks:

<table><caption>Table 2. Prerequisite Hardware-Related Tasks</caption> <colgroup><col></colgroup><thead><tr><th>Task Description</th></tr></thead><tbody><tr><td><div><div><p><a href="https://docs.mulesoft.com/private-cloud/3.2/prereq-hardware#memory-and-cpu-requirements">Verify Memory and CPU Requirements</a></p></div></div></td></tr><tr><td><div><div><p><a href="https://docs.mulesoft.com/private-cloud/3.2/prereq-hardware#device-requirements">Verify Device Requirements</a></p></div></div></td></tr><tr><td><div><div><p><a href="https://docs.mulesoft.com/private-cloud/3.2/prereq-hardware#device-requirements">Verify Disk IOPS</a></p></div></div></td></tr><tr><td><div><div><p><a href="https://docs.mulesoft.com/private-cloud/3.2/prereq-hardware#load-balancer-requirements">Configure Load Balancer</a></p></div></div></td></tr></tbody></table>

## Software Prerequisites

Refer to [Software Prerequisites](https://docs.mulesoft.com/private-cloud/3.2/prereq-software) for additional details and instructions for the
following tasks:

<table><caption>Table 3. Prerequisite Software-Related Tasks</caption> <colgroup><col></colgroup><thead><tr><th>Task Description</th></tr></thead><tbody><tr><td><div><div><p>Operating system prerequisites</p></div></div></td></tr><tr><td><div><div><ul><li><p><a href="https://docs.mulesoft.com/private-cloud/3.2/prereq-software#verify-linux-distribution">Verify Linux Distribution</a></p></li><li><p><a href="https://docs.mulesoft.com/private-cloud/3.2/prereq-software#selinux">Check for SELinux Custom Profiles</a></p></li><li><p><a href="https://docs.mulesoft.com/private-cloud/3.2/prereq-software#enable-and-load-kernel-modules">Enable and Load Kernel Modules</a></p></li><li><p><a href="https://docs.mulesoft.com/private-cloud/3.2/prereq-software#verify-kernel-settings">Verify Kernel Settings</a></p></li></ul></div></div></td></tr><tr><td><div><div><p>Third party software prerequisites</p></div></div></td></tr><tr><td><div><div><ul><li><p><a href="https://docs.mulesoft.com/private-cloud/3.2/prereq-software#install-logical-volume-manager-2-lvm2">Install Logical Volume Manager 2 (LVM2)</a></p></li><li><p><a href="https://docs.mulesoft.com/private-cloud/3.2/prereq-software#determine-if-you-are-using-firewalld">Determine if You Are Using firewalld</a></p></li><li><p><a href="https://docs.mulesoft.com/private-cloud/3.2/prereq-software#remove-local-dns-servers">Remove Local DNS Servers</a></p></li><li><p><a href="https://docs.mulesoft.com/private-cloud/3.2/prereq-software#download-and-install-required-tools">Install Required Tools</a></p></li><li><p><a href="https://docs.mulesoft.com/private-cloud/3.2/prereq-software#remove-server-configuration-management-software">Remove Server Configuration Management Software</a></p></li></ul></div></div></td></tr><tr><td><div><div><p>MuleSoft software prerequisites</p></div></div></td></tr><tr><td><div><div><ul><li><p><a href="https://docs.mulesoft.com/private-cloud/3.2/prereq-software#obtain-install-archive-and-license-key">Obtain Install Archive and License Key</a></p></li><li><p><a href="https://docs.mulesoft.com/private-cloud/3.2/prereq-software#verify-ip-forwarding-and-bridging">Verify IP Forwarding and Bridging</a></p></li><li><p><a href="https://docs.mulesoft.com/private-cloud/3.2/prereq-software#enable-forwarding-on-docker-device">Enable Forwarding on Docker device</a></p></li><li><p><a href="https://docs.mulesoft.com/private-cloud/3.2/prereq-software#verify-ssl-certificate-requirements">Verify SSL Certificate Requirements</a></p></li><li><p><a href="https://docs.mulesoft.com/private-cloud/3.2/prereq-software#uninstall-unsupported-software">Uninstall Unsupported Software</a></p></li></ul></div></div></td></tr></tbody></table>

## Network Prerequisites

Refer to [Network Prerequisites](https://docs.mulesoft.com/private-cloud/3.2/prereq-network) for additional details and instructions for the
following tasks:

<table><caption>Table 4. Prerequisite Network-Related Tasks</caption> <colgroup><col></colgroup><thead><tr><th>Task Description</th></tr></thead><tbody><tr><td><div><div><p><a href="https://docs.mulesoft.com/private-cloud/3.2/prereq-network#verify-static-ips">Verify Static IPs</a></p></div></div></td></tr><tr><td><div><div><p><a href="https://docs.mulesoft.com/private-cloud/3.2/prereq-network#verify-vxlan">Verify VXLAN</a></p></div></div></td></tr><tr><td><div><div><p><a href="https://docs.mulesoft.com/private-cloud/3.2/prereq-network#enable-required-ports">Enable Required Ports</a></p></div></div></td></tr><tr><td><div><div><p><a href="https://docs.mulesoft.com/private-cloud/3.2/prereq-network#verify-nat-traffic-requirements">Verify NAT Traffic Requirements</a></p></div></div></td></tr><tr><td><div><div><p><a href="https://docs.mulesoft.com/private-cloud/3.2/prereq-network#verify-smtp-server-requirements">Verify SMTP Server Requirements</a></p></div></div></td></tr><tr><td><div><div><p><a href="https://docs.mulesoft.com/private-cloud/3.2/prereq-network#verify-external-identity-provider-configuration-and-client-management">Verify External Identity Provider Configuration and Client Management</a></p></div></div></td></tr><tr><td><div><div><p><a href="https://docs.mulesoft.com/private-cloud/3.2/prereq-network#synchronize-clocks">Synchronize Clocks</a></p></div></div></td></tr></tbody></table>

## NFS Prerequisites

Refer to [NFS Server Prerequisites](https://docs.mulesoft.com/private-cloud/3.2/verify-nfs) for additional details and instructions for the
following tasks:

<table><caption>Table 5. Prerequisite NFS-Related Tasks</caption> <colgroup><col></colgroup><thead><tr><th>Task Description</th></tr></thead><tbody><tr><td><div><div><p><a href="https://docs.mulesoft.com/private-cloud/3.2/verify-nfs#verify-nfs-server-setup">Verify NFS Server Setup</a></p></div></div></td></tr><tr><td><div><div><p><a href="https://docs.mulesoft.com/private-cloud/3.2/verify-nfs#verify-required-ports-are-open">Verify Required Ports are Open</a></p></div></div></td></tr><tr><td><div><div><p><a href="https://docs.mulesoft.com/private-cloud/3.2/verify-nfs#verify-nfs-server-is-mounted">Verify NFS Server is Mounted</a></p></div></div></td></tr><tr><td><div><div><p><a href="https://docs.mulesoft.com/private-cloud/3.2/verify-nfs#verify-nfs-performance">Verify NFS Performance</a></p></div></div></td></tr></tbody></table>

## Verify Environment

Perform the steps in [Verify Environment](https://docs.mulesoft.com/private-cloud/3.2/prereq-gravity-check) to ensure that your infrastructure
meets Anypoint Platform PCE requirements.
