---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1eaf9160860c9ed88351913d8981fe71ec5db644206cd75ba5f410e2f161855e
title: Hardware and Software Requirements
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-builder/latest/hardware-software-requirements.md
canonical_url: https://docs.mulesoft.com/rpa-builder/latest/hardware-software-requirements
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d6f5f57a103d3039ce842fb256cebfbdfcbe84c5fade1e7cecb13f53f437c0b3
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.7"
latest: true
---
---
product: RPA Builder
version: 6.7
is-latest-version: true
---

# Hardware and Software Requirements

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Before using RPA Builder, ensure that your environment meets the minimum hardware and software
requirements.

## Hardware Requirements

<table><colgroup><col> <col></colgroup><thead><tr><th>Minimum</th><th>Recommended</th></tr></thead><tbody><tr><td><p>Dual-core 2 GHz CPU (MMX/SSE compatible)</p></td><td><p>Dual-core 2 GHz CPU (MMX/SSE compatible)</p></td></tr><tr><td><p>4 GB of RAM</p></td><td><p>8 GB of RAM</p></td></tr><tr><td><p>30 GB of disk space</p></td><td><p>30 GB (SSD) of disk space</p></td></tr><tr><td></td><td><p>Graphics Accelerator Card</p></td></tr></tbody></table>

## Software Requirements

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Required version</th></tr></thead><tbody><tr><td><p>Microsoft .NET Framework</p></td><td><div><div><p>4.8</p></div></div></td></tr><tr><td><p>Operating System</p></td><td><div><div><p>Any of the following:</p></div><div><ul><li><p>Windows 10 (64 bit)</p><div><ul><li><p>Professional</p></li><li><p>Professional for Workstations</p></li><li><p>Enterprise</p><div><p>No support for Enterprise multi-session (Windows 10 Enterprise for Virtual Desktops).</p></div></li><li><p>Enterprise LTSC</p></li></ul></div></li><li><p>Windows 11</p><div><ul><li><p>Professional</p></li><li><p>Professional for Workstations</p></li><li><p>Enterprise</p><div><p>No support for Enterprise multi-session (Windows 11 Enterprise for Virtual Desktops).</p></div></li></ul></div></li><li><p>Windows Server 2019</p></li><li><p>Windows Server 2022</p></li></ul></div></div></td></tr><tr><td><p>Java</p></td><td><div><div><p>Any of the following:</p></div><div><ul><li><p>Java Runtime Environment 11 (JRE, 64-bit version)</p></li><li><p>Adoptium 11 (JRE, 64-bit version)</p></li></ul></div></div></td></tr></tbody></table>

### File System Permission Requirements

RPA Builder needs full write access to folders that are critical to its functioning. To avoid issues
during the setup process and subsequent RPA Builder executions, ensure that:

- You install RPA Builder as an administrator

  If you don’t run the setup file as an administrator, the installation process might not finish
  successfully. If this happens, make sure you reinstall RPA Builder by running the setup file as an
  administrator.

- RPA Builder has full write access to these folders and any subfolders and files inside them:

  - `C:\Users\<USERNAME>\Documents\Mulesoft`

  - `C:\Users\Public\Documents\Mulesoft`

  - `C:\Users\<USERNAME>\AppData\Local\MuleSoft_LLC`

  - `C:\Users\<USERNAME>\AppData\Roaming\MuleSoft`

  - `C:\ProgramData\Mulesoft\RPABuilder\Cache`

- Your environment isn’t blocking the execution of any RPA process

  The operating system can block the execution of certain files. Make sure that all executable
  (`.exe`) files inside the RPA Builder home directory and its subfolders are allowed to run.

### Check for Software Interference

Some software can prevent RPA Builder from working properly. Resolve any software issues you find
before installing RPA Builder.

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Software</th><th>Problem</th><th>Solution</th></tr></thead><tbody><tr><td><div><div><p><strong>Microsoft OneDrive</strong></p></div><div><p><a href="https://www.microsoft.com/en-us/microsoft-365/onedrive/online-cloud-storage">Microsoft OneDrive</a> is an application for backing up data from a computer.</p></div></div></td><td><div><div><p>When you turn on Microsoft OneDrive backup for the Documents folder on your computer, it moves this folder to a different location. When RPA Builder starts, it tries to clean up the cache folder, but OneDrive redirects this to the new location where RPA Builder doesn’t have permission to write:</p></div><div><ul><li><p>From: <code>C:\Users\&lt;username&gt;\Documents\Mulesoft\Cache</code></p></li><li><p>To: <code>C:\Users\&lt;username&gt;\OneDrive\Documents\Mulesoft\Cache</code></p></li></ul></div><div><p>This causes an error that you can find in the log files:</p></div><div><p><code>System.IO.IOException: Access to the path 'C:\Users\&lt;username&gt;\OneDrive\Documents\Mulesoft\Cache' is denied</code>.</p></div><div><p>A user describes this problem in detail in a <a href="https://learn.microsoft.com/en-us/answers/questions/5247101/onedrive-remapped-my-folder-structure-please-rever?forum=msoffice-all&amp;referrer=answers">Microsoft Community thread</a>.</p></div></div></td><td><div><div><p>If you use RPA Builder on a computer that has OneDrive, don’t let OneDrive back up your Documents folder.</p></div><div><p>The <a href="https://support.microsoft.com/en-us/office/back-up-your-folders-with-onedrive-d61a7930-a6fb-4b95-b28a-6552e77c3057?culture=en-us&amp;country=us#ID0EDBH=Windows">Microsoft OneDrive documentation</a> explains how to exempt the Documents folder from the OneDrive backup.</p></div></div></td></tr></tbody></table>

## Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application</th><th>Version</th></tr></thead><tbody><tr><td><p>RPA Recorder</p></td><td><p>6.6.0 and later</p></td></tr><tr><td><p>RPA Bot</p></td><td><p>1.0.0 and later</p></td></tr></tbody></table>

## See Also

- [Installing and Configuring RPA Builder](https://docs.mulesoft.com/rpa-builder/latest/install-and-configure)
