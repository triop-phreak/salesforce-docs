---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 88917dd1e1fce2962871d1ef4301ea37091089974afb3848cc446c8539757016
title: Error After Installing Salesforce CLI on PowerShell Using npm
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-setup/guides/sfdx-setup/sfdx-setup-trouble-power-npm.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-setup/guide/sfdx-setup-trouble-power-npm.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 54a73d4e4fa457e8176703e70a7b412b9c9ed6af58890016f416f472ea5faefa
products:
  - Salesforce Platform
---

# Error After Installing Salesforce CLI on PowerShell Using npm

After installing Salesforce CLI on Windows PowerShell using npm, you get a security policy error whenever you try to execute any CLI command. Installing with the Windows-specific installer works correctly.

The error looks something like this:

```nolang
sf : File C:\Users\<username>\AppData\Roaming\npm\sf.ps1 cannot be loaded because running scripts is disabled on this system
```

The problem is that you have a PowerShell execution policy configured for your computer that’s blocking Salesforce CLI from working correctly.

To fix the error, work with your administrator to manage the policy settings on your computer to disable the one that's blocking Salesforce CLI. For more information, see [about_Execution_Policies](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_execution_policies?view=powershell-7.4) in the Microsoft PowerShell documentation.
