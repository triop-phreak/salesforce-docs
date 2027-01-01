---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 660fb0c438c2239d4a8c17520c016f082c7d2359266914e8b8c7c3e0c59cd9f1
title: Decide Between Template Data Mentions and Mail Merge
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/quip_mail_merge.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.quip_mail_merge.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9e9b677f8255837707a3b4587849b6f1bb4db77dbe2d136d0d30da39b65dd9af
description: Templates save time copying and pasting, standardize your business practices, and help you get the most out of your Salesforce data. To auto-fill your embedded templates with data from a Salesforce record, you can use Salesforce Template Data Mentions or mail merge syntax.
products:
  - Quip
  - Cross Cloud
release: "264"
---
# Decide Between Template Data Mentions and Mail Merge

Templates save time copying and pasting, standardize your business practices, and help you get the most out of your Salesforce data. To auto-fill your embedded templates with data from a Salesforce record, you can use Salesforce Template Data Mentions or mail merge syntax.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

What are Salesforce Template Data Mentions?

Salesforce Template Data Mentions let you insert placeholders for Salesforce record fields in templates without going to the Object Manager to find an object’s field names. Salesforce Template Data Mentions use simple picklists to show you which fields you can use right from the template. When a user creates a document from an embedded template, the Salesforce Data Mentions automatically populate with record’s data and continue to stay up to date.

What is Mail Merge Syntax?

Mail merge templates include variables called merge fields where data from your Salesforce records—for example a contact's name and address—displays in the generated document. When a user creates a document from an embedded template, the current Salesforce data is populated, but doesn’t dynamically update. Quip supports basic mail merge syntax for auto-filling data from Salesforce records. This syntax supports standard and custom fields that are directly on the Salesforce object, and lookup fields up to one level. You can find available mail merge fields in the Object Manager under an object's Field Name.

Salesforce Template Data Mentions and Mail Merge Features

  
|   | Salesforce Template Data Mentions | Mail Merge Syntax |
| --- | --- | --- |
| Shows available Salesforce record fields during template creation | ![green checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/resources-global/_corporate/images/checkmark.png) | ![no (red x)](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/resources-global/_corporate/images/crossmark.png) |
| Supports standard and custom fields | ![green checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/resources-global/_corporate/images/checkmark.png) | ![green checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/resources-global/_corporate/images/checkmark.png) |
| Lets users search Salesforce field names during template creation | ![green checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/resources-global/_corporate/images/checkmark.png) | ![no (red x)](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/resources-global/_corporate/images/crossmark.png) |
| Supports up to 250 fields, with no more than 20 lookup fields, per template | ![green checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/resources-global/_corporate/images/checkmark.png) | ![green checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/resources-global/_corporate/images/checkmark.png) |
| Uses available fields from a specific Salesforce org when you add them to a template\* | ![green checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/resources-global/_corporate/images/checkmark.png) | ![no (red x)](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/resources-global/_corporate/images/crossmark.png) |
| Auto-fills Salesforce record field data on document creation in Salesforce | ![green checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/resources-global/_corporate/images/checkmark.png) | ![green checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/resources-global/_corporate/images/checkmark.png) |
| Doesn’t populate Salesforce data when data is unavailable on record | ![green checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/resources-global/_corporate/images/checkmark.png) | ![green checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/resources-global/_corporate/images/checkmark.png) |
| Lets you populate images | ![no (red x)](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/resources-global/_corporate/images/crossmark.png) | ![green checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/resources-global/_corporate/images/checkmark.png) |
| Lets you add a custom message when data is unavailable on the record | ![no (red x)](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/resources-global/_corporate/images/crossmark.png) | ![green checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/resources-global/_corporate/images/checkmark.png) |
| Works in templates and documents\*\* | ![no (red x)](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/resources-global/_corporate/images/crossmark.png) | ![green checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/resources-global/_corporate/images/checkmark.png) |
| Continually updates Salesforce data to keep documents up to date | ![green checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/resources-global/_corporate/images/checkmark.png) | ![no (red x)](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/resources-global/_corporate/images/crossmark.png) |
| Allows searching for titles containing Salesforce data in Quip | ![green checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/resources-global/_corporate/images/checkmark.png) | ![green checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/resources-global/_corporate/images/checkmark.png) |
| Displays titles containing Salesforce data in the Associated Documents and Files components | ![no (red x)](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/resources-global/_corporate/images/crossmark.png) | ![green checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/resources-global/_corporate/images/checkmark.png) |
| Styles Salesforce data in a distinct manner to make data recognizable | ![green checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/resources-global/_corporate/images/checkmark.png) | ![no (red x)](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/resources-global/_corporate/images/crossmark.png) |
| Lets user hover over Salesforce data to see additional record details | ![green checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/resources-global/_corporate/images/checkmark.png) | ![no (red x)](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/resources-global/_corporate/images/crossmark.png) |
| Lets users update Salesforce data in a document and automatically sync changes to Salesforce | ![green checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/resources-global/_corporate/images/checkmark.png) | ![no (red x)](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/resources-global/_corporate/images/crossmark.png) |
| When Mirrored Salesforce Permissions are on, users see only the populated fields that they have access to in Salesforce | ![green checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/resources-global/_corporate/images/checkmark.png) | ![no (red x)](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/resources-global/_corporate/images/crossmark.png) |

\*When you add a template data mention to a template, you choose which Salesforce org the data mention pulls data from. If you embed that template in a record in a different Salesforce org, the data mentions can’t recognize the Salesforce org and end users receive an error.

\*\*Salesforce Template Data Mentions work only in templates. You can use mail merge syntax and regular Salesforce Data Mentions in templates, documents, and spreadsheets.

Considerations for Choosing Between Data Mentions and Mail Merge

In general, we recommend using Salesforce Template Data Mentions to streamline your business processes. Consider using mail merge syntax if:

- You want to create and test your templates in Sandbox before moving them to your production Salesforce org. Templates using Salesforce Template Data Mentions are tied to the org they’re created in.
- You don’t want users to update populated fields from within documents.
- You want documents created from a template to capture a moment in time and don’t want them to update with the latest Salesforce data.
- You have [Mirrored Salesforce Permissions](https://help.salesforce.com/articleView?id=xcloud.quip_mirrored_perms_setup.htm&type=5&language=en_US) turned on, but want to give users access to Salesforce data in Quip that they don’t have access to in Salesforce.
- You want to embed a document or spreadsheet instead of a [template](https://help.salesforce.com/articleView?id=xcloud.quip_templates.htm&type=5&language=en_US). Salesforce Template Data Mentions work only in documents marked as templates.
- You want to use Template Mode for Salesforce live apps, like the Salesforce List live app, or for Salesforce reports. Template Mode supports only mail merge syntax and not data mentions.

#### See Also

- [_Knowledge Article_: The Quip Document Component for Salesforce: A Guide for Admins](https://help.salesforce.com/articleView?id=000355089&type=1&mode=1&language=en_US)