---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 78aec5b8178b67c98fe5b7d0d54e6bb355d1cb50a337bba66d6a093785438131
title: Deploy Applications with Shield Platform Encryption Enabled
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_deployment.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_deployment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 554e0b1751237465b6b5d93336cbf63829a84ac8e0d687c15f0e8cf9a4500281
description: As a developer, you can deploy applications to your org by using tools such as Salesforce Extensions for Visual Studio Code, Migration Tool, and Postman. When you deploy your application, the setting of the Encrypted Field attribute is determined by its setting in the target org.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Deploy Applications with Shield Platform Encryption Enabled

As a developer, you can deploy applications to your org by using tools such as Salesforce Extensions for Visual Studio Code, Migration Tool, and Postman. When you deploy your application, the setting of the Encrypted Field attribute is determined by its setting in the target org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Salesforce Classic (not available in all orgs) and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Salesforce Shield or Shield Platform Encryption licenses.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in <strong>Developer</strong> Edition.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note This page is about Shield Platform Encryption, not Classic Encryption. [What's the difference?](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_vs_classic_encryption.htm&type=5&language=en_US)

Use this table as a guide when deploying your application between orgs with different Shield Platform Encryption settings.

  
| Source Organization | Target Organization | Result |
| --- | --- | --- |
| Shield Platform Encryption enabled | Shield Platform Encryption enabled | The source Encrypted field attribute indicates enablement. |
| Shield Platform Encryption enabled | Shield Platform Encryption not enabled | The Encrypted field attribute is ignored. |
| Shield Platform Encryption not enabled | Shield Platform Encryption enabled | The target Encrypted field attribute indicates enablement. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note The setting of the Encrypted Field attribute in the target org is the one that's honored.

You can also deploy Shield Platform Encryption by using the [PlatformEncryptionSettings Metadata API](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_platformencryptionsettings.htm). Regardless of how you deploy, Salesforce automatically checks to see if the implementation violates Shield Platform Encryption guidelines.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Salesforce doesn’t impose a hard limit on the number of fields that you can encrypt, but there is one functional limitation. If you have Shield Platform Encryption enabled and you want to deploy packages, you can only deploy 80 fields at a time. If you configure 80 or more fields to encrypt, you must deploy the package in phases. which include fewer than 80 fields in each one.

#### See Also

- [_Metadata API Developer Guide_: PlatformEncryptionSettings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_platformencryptionsettings.htm)
- [Fix Compatibility and Configuration Problems](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_validation_errors.htm&release=264.0.0&type=5 "When you select fields or files to encrypt with Shield Platform Encryption, Salesforce automatically checks for potential side effects. The validation service then warns you if any existing settings may pose a risk to data access or your normal use of Salesforce. You have some options for how to clear up these problems.")
- [How Shield Platform Encryption Works in a Sandbox](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_sandboxes.htm&release=264.0.0&type=5 "Refreshing a sandbox from a production org creates an exact copy of the production org. If Shield Platform Encryption is enabled on the production org, all encryption settings are copied to the sandbox, including tenant secrets created in production. This is true for all Shield Platform Encryption features.")