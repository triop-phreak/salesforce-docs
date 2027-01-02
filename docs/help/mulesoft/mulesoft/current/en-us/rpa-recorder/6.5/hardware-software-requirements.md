---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d75f131ebe373a7e275bf03a7958a101d68a33873114b627dbb61ea9950e6bac
title: Hardware and Software Requirements
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-recorder/6.5/hardware-software-requirements.md
canonical_url: https://docs.mulesoft.com/rpa-recorder/6.5/hardware-software-requirements
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c1426e04f615249e59417e4b8e9f5867717845d4bf725e3302c0acc85a93a7dd
description: MuleSoft Documentation Site
products:
  - RPA Recorder
release: "6.5"
latest: false
---
---
product: RPA Recorder
version: 6.5
---

# Hardware and Software Requirements

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Before using RPA Recorder, ensure that your environment meets the minimum hardware and software
requirements.

## Hardware Requirements

<table><colgroup><col> <col></colgroup><thead><tr><th>Minimum</th><th>Recommended</th></tr></thead><tbody><tr><td><p>Dual-core 2 GHz CPU (MMX/SSE compatible)</p></td><td><p>Dual-core 3 GHz CPU (MMX/SSE compatible)</p></td></tr><tr><td><p>8 GB of RAM</p></td><td><p>16 GB of RAM</p></td></tr><tr><td><p>5 GB of disk space</p></td><td><p>10 GB (SSD) of disk space</p></td></tr></tbody></table>

## Software Requirements

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Required version</th></tr></thead><tbody><tr><td><p>Microsoft .NET Framework</p></td><td><p>4.8</p></td></tr><tr><td><p>Operating System</p></td><td><div><div><p>Any of the following:</p></div><div><ul><li><p>Windows 10 (64 bit)</p><div><ul><li><p>Professional</p></li><li><p>Professional for Workstations</p></li><li><p>Enterprise</p><div><p>No support for Enterprise multi-session (Windows 10 Enterprise for Virtual Desktops).</p></div></li><li><p>Enterprise LTSC</p></li></ul></div></li><li><p>Windows 11</p><div><ul><li><p>Professional</p></li><li><p>Professional for Workstations</p></li><li><p>Enterprise</p><div><p>No support for Enterprise multi-session (Windows 11 Enterprise for Virtual Desktops).</p></div></li></ul></div></li><li><p>Windows Server 2019</p></li><li><p>Windows Server 2022</p></li></ul></div></div></td></tr></tbody></table>

### Recommended System Settings

- Display resolution: Full HD 1080p (1920 × 1080) or higher

### File System Permission Requirements

RPA Recorder needs full write access to folders that are critical to its functioning. To avoid
issues during the setup process and subsequent RPA Recorder executions, ensure that:

- You install RPA Recorder as an administrator

  If you don’t run the setup file as an administrator, the installation process might not finish
  successfully. If this happens, ensure you reinstall RPA Recorder by running the setup file as an
  administrator.

- RPA Recorder has full write access to the following folders and any subfolders and files inside
  them:

  - `C:\Program Files\MuleSoft\RPARecorder`

  - `C:\RPARecorder`

- Your environment is not blocking the execution of any RPA process

  The operating system can block the execution of certain files. Ensure that all executable (`.exe`)
  files inside the RPA Recorder home directory and its subfolders are allowed to run.

## Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application</th><th>Version</th></tr></thead><tbody><tr><td><p>RPA Builder</p></td><td><p>6.4.0 and later</p></td></tr><tr><td><p>RPA Bot</p></td><td><p>1.4.0 and later</p></td></tr></tbody></table>

## See Also

- [Install and Start RPA Recorder](https://docs.mulesoft.com/rpa-recorder/6.5/getting-started)
