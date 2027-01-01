---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a656da236e8a4018dabdfde0ea330bbcb09c80668e5dd22e41dba9c274720c41
title: Call External Services from Code Extensions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_cdp_2027_winter_code_extensions_external_services.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2027_winter_code_extensions_external_services.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 89a4e412f212d5bdb4e046324d06675dee2e5ed9d0decfde4d9e503dc3ee8efc
description: In Data 360, use named credentials to call external HTTPS services from code extension scripts and functions. Use the service response in your code to enrich, validate, look up, or classify your data.
products:
  - Cross Cloud
release: "264"
---
# Call External Services from Code Extensions

In Data 360, use named credentials to call external HTTPS services from code extension scripts and functions. Use the service response in your code to enrich, validate, look up, or classify your data.

**Where:** This change applies to Data 360 in Enterprise, Performance, Unlimited, and Developer editions. This feature isn't available in Government Cloud.

**When:** This feature is available starting in November 2026.

**How:** Set up an external credential, named principal, and named credential. Then grant the Platform Integration User access to the external credential principal in a permission set. In a code extension script or function, reference the named credential as `callout:<Named_Credential_Name>` when you send the request.

#### See Also

- [_Salesforce Developer Help_: Set Up External Callouts](https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/set-up-external-callouts.html)
- [_Salesforce Developer Help_: Call External Services in Code Extension Scripts](https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/use-external-callout-in-custom-script.html)
- [_Salesforce Developer Help_: Call External Services in Code Extension Functions](https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/use-external-callout-in-custom-function.html)