---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dbf2c623894a8d93f9b7a723057424561e84ba4cf19abb288065641448d51a9d
title: Considerations for Newline Characters and Computing the SHA-256 Hash
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/change-data-capture/guides/change-data-capture/cdc-data-diff-event-fields-considerations.md
canonical_url: https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-data-diff-event-fields-considerations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c77473648588226282cd9555fd43f8f8ecf368d7fad37b34d7f5c9db3bd07df8
products:
  - Salesforce Platform
---

# Considerations for Newline Characters and Computing the SHA-256 Hash

The content that Salesforce uses to generate the SHA-256 hash might have newline characters transformed by the browser. Many browsers transform newline characters to `\r\n` in record field values before records are stored in Salesforce. Also, Salesforce trims leading and trailing white spaces in field values.

Before you generate the SHA-256 hash value, ensure that the reconstructed content from the diff contains the same newline characters as the original content and that no new leading or trailing white spaces are added. For example, when you save the content in a file, the operating system can add a trailing white space character.

**note:** If you used the API to create or update field values, the newline characters supplied by the application are honored and stored in Salesforce without further transformations.

Windows systems represent the newline character as a carriage return and line-feed character sequence (`\r\n`). UNIX and UNIX-based systems, like macOS and Linux, represent the newline character as a line-feed character (`\n`).

