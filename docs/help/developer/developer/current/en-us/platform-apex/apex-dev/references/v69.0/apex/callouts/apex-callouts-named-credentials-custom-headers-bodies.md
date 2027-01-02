---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d37690faba5197bcc3b38b7720cedbc059a345e5f31ec027dcfdeb2f946413f8
title: Custom Headers and Bodies of Apex Callouts That Use Named Credentials
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/callouts/apex-callouts-named-credentials-custom-headers-bodies.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-callouts-named-credentials-custom-headers-bodies.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0c30540ded817f575f303d6493bdd00526ffabe03868dfdb918b8eba01142d9e
products:
  - Salesforce Platform
---

# Custom Headers and Bodies of Apex Callouts That Use Named Credentials

Salesforce generates a standard authorization header for each callout to a named-credential-defined endpoint, but you can disable this option. Your Apex code can also use merge fields to construct each callout’s HTTP header and body.

This flexibility enables you to use named credentials in special situations. For example, some remote endpoints require security tokens or encrypted credentials in request headers. Some remote endpoints expect usernames and passwords in XML or JSON message bodies. Customize the callout headers and bodies as needed.

The Salesforce admin must set up the named credential to allow Apex code to construct headers or use merge fields in HTTP headers or bodies. The following table describes these callout options for the named credential.

| Field                                                                     | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| ------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Generate Authorization Header`                                           | By default, Salesforce generates an authorization header and applies it to each callout that references the named credential.<br/>Deselect this option only if one of the following statements applies.<br/><ul><li>The remote endpoint doesn’t support authorization headers.</li><li>The authorization headers are provided by other means. For example, in Apex callouts, the developer can have the code construct a custom authorization header for each callout.</li></ul><br/>This option is required if you reference the named credential from an external data source. |
| `Allow Merge Fields in HTTP Header`<br/>`Allow Merge Fields in HTTP Body` | In each Apex callout, the code specifies how the HTTP header and request body are constructed. For example, the Apex code can set the value of a cookie in an authorization header.<br/>These options enable the Apex code to use merge fields to populate the HTTP header and request body with org data when the callout is made.<br/>These options aren’t available if you reference the named credential from an external data source.                                                                                                                                       |

**See Also**

- [Merge Fields for Apex Callouts That Use Named Credentials](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-callouts-named-credentials-merge-fields.md)
- [_Salesforce Help_: Named Credentials](https://help.salesforce.com/HTViewHelpDoc?id=named_credentials_about.htm)
