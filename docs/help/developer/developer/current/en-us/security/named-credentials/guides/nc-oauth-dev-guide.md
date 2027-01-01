---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3593faeab89b69f6f439bc61a05c3bc338e9b07efef73a55fff4c420da7ee726
title: Named Credentials Developer Guide for OAuth
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/security/named-credentials/guides/nc-oauth-dev-guide.md
canonical_url: https://developer.salesforce.com/docs/platform/named-credentials/guide/nc-oauth-dev-guide.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e52e99109119ba8f69812bfed91c8c53d48313f197739c4c8f190fde085290b2
products:
  - Security
---
# Named Credentials Developer Guide for OAuth

A named credential specifies the URL of a callout endpoint and its required authentication parameters in one definition. Using named credentials abstracts away the details of authentication protocols like OAuth and simplifies code for Apex developers. Though named credentials are represented by metadata, the standard Metadata API can’t fully expose the definition of a credential and render sensitive information like tokens in plain text.

A dedicated Connect API for named credentials closes this gap and provides Apex developers a means to create and manage credentials from your own code. This short guide walks through some relevant code samples to emulate as you use credentials against endpoints that require the OAuth protocol.

If you prefer to create and manage named credentials through the UI, see [Create or Edit an External Credential](https://help.salesforce.com/s/articleView?id=xcloud.nc_create_edit_external_credential.htm&type=5) and [Create or Edit a Named Credential](https://help.salesforce.com/s/articleView?id=xcloud.nc_create_edit_named_credential.htm&language=en_US&type=5). These links contain information on the various parameters found in credentials, such as principal-level scopes versus credential-level scopes.
