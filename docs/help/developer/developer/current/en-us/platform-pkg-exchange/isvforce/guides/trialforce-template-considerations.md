---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7dc29833b5b2cbc6c9768192f029c45f8e684dafc6ff5946d9c62895f6a24119
title: Considerations for Trialforce Templates
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/trialforce-template-considerations.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/trialforce-template-considerations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 315ca719b78b8831d2e31dc53a5dffced811bebbe2378f6dd4b03ad1bf02e352
products:
  - AppExchange
---

# Considerations for Trialforce Templates

Learn the considerations for creating and using Trialforce templates, which are approximate snapshots of your Trialforce Source Organization (TSO).

| Required Editions                                                                                                                                                                 |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Available in: Salesforce Classic ([not available in all orgs](https://help.salesforce.com/s/articleView?id=xcloud.overview_edition_lex_only.htm&type=5)) and Lightning Experience |
| Available in: **Developer**, **Professional**, and **Enterprise** Edition                                                                                                         |

- You can create Trialforce templates only if the TSO is a trial org.
- Template size can’t exceed 1 GB. Larger templates fail to create.
- Before you create a template, make sure that the TSO admin has a license for the solution that’s installed in the TSO.
- You can create up to 10 Trialforce templates per TSO. In Setup for Trialforce, you [create a Trialforce template](https://developer.salesforce.com/docs/platform/isvforce/guide/trialforce-creating-template.md) by clicking the **New Trialforce Template** button. If the button is unavailable, delete templates before creating new ones. If you require more than 10 templates, contact Salesforce Partner Support.
- For security reasons, Personally Identifiable Information (PII) on the User Object, such as that in the address fields, is scrubbed from templates. PII in custom objects and fields isn’t modified.
- Due to data security reasons, if your TSO was converted from a trial org to an active org, you can’t use it to create a Trialforce template. To see if the TSO is a trial org, in Setup, find and select **Company Information**. Under User Licenses, if the licenses have an expiration date, the TSO is a trial org.
- If the TSO is converted to an active, paying org, then you can no longer use any associated Trialforce templates to create trial orgs.
- When you create a TSO, Salesforce sets the default trial length to 10 days for trial orgs created from a Trialforce template. To get help with the default trial length, or to change the trial length associated with a template, contact Salesforce Partner Support.
- Starting in Winter ’27, you must verify the email-sending domains in your Trialforce management org (TMO) to create a new associated TSO for a [branded email set](https://developer.salesforce.com/docs/platform/isvforce/guide/trialforce-creating-branded-emails.html). This requirement also applies to new templates generated from TSOs associated with your TMO in previous releases.
