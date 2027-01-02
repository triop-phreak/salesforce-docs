---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2ea995f00ac056176716283564c174239b63666eb728de211cea7912d82ec564
title: Error Installing on Windows About the PATH Not Updated
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-setup/guides/sfdx-setup/sfdx-setup-trouble-windows-path-var.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-setup/guide/sfdx-setup-trouble-windows-path-var.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c1f69c6707ee9a494b75d3e73e63cf10b0c5d47c4d2c0ccf39bf05428e1b0b1d
products:
  - Salesforce Platform
---

# Error Installing on Windows About the PATH Not Updated

While installing Salesforce CLI on Windows using the `*.exe` installer executable, you get the error `PATH not updated, original length XX > 1024`, where `XX` is a number greater than 1024.

The error looks something like this:

![Windows installer showing an error about the PATH not being updated.](https://developer.salesforce.com/media/sfdx-setup/sfdx_setup_windows_install_path_error.png)

The problem is that your PATH environment variable has a value whose string length is greater than 1024. This limitation isn’t from Salesforce CLI; rather, it’s a limitation of the [Nullsoft Scriptable Install System (NSIS)](https://nsis.sourceforge.io/Path_Manipulation#Warning), which Salesforce CLI uses for its Windows installer. The installer is checking for the PATH length on your computer to make sure that NSIS fails gracefully and doesn't get into a bad state.

To fix the problem, manually update your PATH variable to be shorter, such as removing unneeded paths. Check your Windows documentation for details.

**note:** Be careful updating your PATH variable, especially the one in your System Variables; updating it incorrectly can cause major headaches. Check with your admin, just to be sure.
