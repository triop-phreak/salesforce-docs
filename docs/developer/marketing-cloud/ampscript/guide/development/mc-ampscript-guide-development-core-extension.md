---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 228fb182ebfce5fa58dc23884523cf038dab22930226cfaaf0ad633e5daafa06
title: AMPscript Core Extension for Visual Studio Code
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/ampscript/guide/development/mc-ampscript-guide-development-core-extension.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/guide/mc-ampscript-guide-development-core-extension.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ac2ea7bbe8dbece8709086b884501d12cb4519cea409e766fcf3b95bfe78b32f
products:
  - Marketing Cloud Engagement
---
# AMPscript Core Extension for Visual Studio Code

Salesforce Labs has created the AMPscript Core extension for Visual Studio Code (VS Code). This extension provides AMPscript developers with several benefits, including syntax highlighting for AMPscript code. The extension can also create a server on your local computer that provides a live preview of your rendered HTML and AMPscript code.

**note:** The AMPscript Core extension is a community-supported project, not an official Salesforce product. Salesforce Support can’t assist with this extension. The extension uses the Apache License, version 2.0.

## Capabilities

The AMPscript Core extension for VS Code includes several capabilities:

- AMPscript syntax highlighting.
- A server that runs on your computer, providing a live preview of HTML and AMPscript content in your browser.
- The ability to test data extension functions using local .csv files.

## Syntax Support

The extension supports the majority of AMPscript keywords and syntactical elements.

| Element                                                                                                                                                                                                                        | Example                                       | Currently Supported? |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------- | -------------------- |
| [Inline AMPscript](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/language-basics/mc-ampscript-guide-language-basics-adding-to-content.md#inline-ampscript)                                                                                                                | `%%=...=%%`                                   | ✅ Yes               |
| [AMPscript blocks](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/language-basics/mc-ampscript-guide-language-basics-adding-to-content.md#ampscript-code-blocks)                                                                                                           | `%%[...]%%`                                   | ✅ Yes               |
| [AMPscript tag syntax](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/language-basics/mc-ampscript-guide-language-basics-adding-to-content.md#ampscript-tag-based-syntax)                                                                                                  | `<script language="ampscript"> ... </script>` | ✅ Yes               |
| [AMPscript variables](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/language-basics/mc-ampscript-guide-language-basics-variables.md)                                                                                                                                      | `@varName`                                    | ✅ Yes               |
| [Logical operators](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/language-basics/mc-ampscript-guide-language-basics-condition-evaluation.md)                                                                                                                             | `==`, `>=`, `<=`, `!=`                        | ✅ Yes               |
| [Loops](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/language-basics/mc-ampscript-guide-language-basics-for-loops.md)                                                                                                                                                    | `For @counter = 1 to @repetitions do ...`     | ✅ Yes               |
| [`If` statements](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/language-basics/mc-ampscript-guide-language-basics-if-statements.md)                                                                                                                                      | `If @value == 42 then ...`                    | ✅ Yes               |
| [System time & date strings](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/language-basics/mc-ampscript-guide-language-basics-personalization-strings-system.md)                                                                                                          | `xtlongdate`, `xtyear`, `xtmonth`             | 🚫 No                |
| System [sender](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/language-basics/mc-ampscript-guide-language-basics-personalization-strings-sender.md) and [recipient](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/language-basics/mc-ampscript-guide-language-basics-personalization-strings-recipient.md) variables | `_emailaddr`, `_fullname`, `replyname`        | 🚫 No                |

## Function Support

The extension supports AMPscript functions that are commonly used to personalize messages and evaluate conditions.

| Function category                                                                                                                                              | Supported? | Notes                                                                                                                                                       |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Marketing Cloud Engagement SOAP API functions](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-api/mc-ampscript-reference-api.html)         | 🚫 No      |                                                                                                                                                             |
| [Contact model functions](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-contacts/mc-ampscript-reference-contacts.html)                     | 🚫 No      |                                                                                                                                                             |
| [Content functions](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-content/mc-ampscript-reference-content.html)                             | 🟡 Partial | The extension can’t retrieve content from your Marketing Cloud Engagement account, but it can use data from files stored on your computer.                  |
| [Data extension functions](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-data-extension/mc-ampscript-reference-data-extension.html)        | 🟡 Partial | The extension can’t retrieve data extensions from your Marketing Cloud Engagement account, but it can retrieve data from CSV files stored on your computer. |
| [Date and time functions](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-date-time/mc-ampscript-reference-date-time.html)                   | 🟡 Partial | The extension can’t retrieve information from your Marketing Cloud Engagement account, such as the timestamp for the beginning of a send.                   |
| [Encryption functions](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-encryption/mc-ampscript-reference-encryption.html)                    | 🚫 No      |                                                                                                                                                             |
| [HTTP functions](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-http/mc-ampscript-reference-http.html)                                      | 🚫 No      |                                                                                                                                                             |
| [Math functions](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-math/mc-ampscript-reference-math.html)                                      | ✅ Yes     |                                                                                                                                                             |
| [Microsoft Dynamics CRM functions](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-mscrm/mc-ampscript-reference-microsoft-dynamics-crm.html) | 🚫 No      |                                                                                                                                                             |
| [Sales and Service Cloud functions](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-salesforce/mc-ampscript-reference-salesforce.html)       | 🚫 No      |                                                                                                                                                             |
| [Site functions](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-sites/mc-ampscript-reference-sites.html)                                    | 🚫 No      |                                                                                                                                                             |
| [SMS functions](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-sms/mc-ampscript-reference-sms.html)                                         | 🚫 No      |                                                                                                                                                             |
| [Social functions](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-social/mc-ampscript-reference-social.html)                                | 🚫 No      |                                                                                                                                                             |
| [String functions](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-string/mc-ampscript-reference-string.html)                                | 🟡 Partial | `StringToDate()` and `StringToHex()` functions aren’t available.                                                                                            |
| [Utility functions](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-utilities/mc-ampscript-reference-utilities.html)                         | 🟡 Partial | The extension can’t interact with your Marketing Cloud Engagement account. For example, you can’t use the `RaiseError()` function to cancel an email send.  |
