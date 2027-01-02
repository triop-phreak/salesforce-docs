---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 341c71d94379252dafc1670aaefe253642ca147690b59d903365b831a3b04b10
title: Lead and License Records in the License Management App
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/lma/lma-terms-relationships.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg2-dev/guide/lma-terms-relationships.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d48d6557daa88e41b7613e8a529aefb090560db3fc9034f51d2662a719223970
products:
  - AppExchange
---

# Lead and License Records in the License Management App

Each time a customer installs your managed package, the License Management App (LMA) creates lead and license records.

The key objects in the LMA are Package, Lead, and License.

- Package—The LMA includes a Package custom object and a Package Version custom object. These objects display details about each 1GP or 2GP package and package version you’ve listed on AgentExchange.
- Lead —The Lead standard object gives you details about who installed your package, such as the installer’s name, company, and email address. Lead records created by the LMA are just like the ones you use elsewhere in Salesforce, except the lead source is Package Installation. You can manually convert leads into accounts and contacts. When you convert a lead, the license record links to the converted account or contact.
- License—The License custom object gives you control over how many users in the customer’s org can access your package and for how long. Each license record links to a lead record and a package record.

To understand which actions you must take and which actions the LMA handles for you, review this table.

| Action                                                                                             | Who Takes This Step  |
| -------------------------------------------------------------------------------------------------- | -------------------- |
| Your package is installed by a new subscriber.                                                     | Customer or prospect |
| A lead record is created with the customer’s name, company, and email address.                     | LMA                  |
| A license record is created according to the values you specified when you registered the package. | LMA                  |
| The lead record is converted to account and contact records. (Optional)                            | You (ISV partner)    |
| Account and contact records are associated with the license record.                                | LMA                  |

**note:** Lead [assignment rules](https://help.salesforce.com/s/articleView?id=service.customize_leadrules.htm) aren't triggered for leads created by the LMA.
