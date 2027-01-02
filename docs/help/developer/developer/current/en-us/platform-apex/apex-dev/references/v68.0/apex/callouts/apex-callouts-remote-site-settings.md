---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b1fbfbd8b3336f9260900215f2ed3c67c8c674c24bf238da70e330f9219284b1
title: Adding Remote Site Settings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/callouts/apex-callouts-remote-site-settings.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-callouts-remote-site-settings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: df94ec9ae92fa0186cbf6a7d1e54bce0c63fb4dd44dc28e8d12f8081ab704fa7
products:
  - Salesforce Platform
---

# Adding Remote Site Settings

Before any Apex callout can call an external site, that site must be registered in the Remote Site Settings page, or the callout fails. Salesforce prevents calls to unauthorized network addresses.

**note:** If the callout specifies a named credential as the endpoint, you don’t need to configure remote site settings. A named credential specifies the URL of a callout endpoint and its required authentication parameters in one definition. To set up named credentials, see “Define a Named Credential” in the Salesforce Help.

To add a remote site setting:

1.  From Setup, enter `Remote Site Settings` in the `Quick Find` box, then select **Remote Site Settings**.
2.  Click **New Remote Site**.
3.  Enter a descriptive term for the `Remote Site Name`.
4.  Enter the URL for the remote site.
5.  Optionally, enter a description of the site.
6.  Click **Save**.

**tip:** For best performance, verify that your remote HTTPS encrypted sites have OCSP (Online Certificate Status Protocol) stapling turned on.
