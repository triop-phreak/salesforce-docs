---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1623b47a50f28a7801bc0057695aa1391dce709d7f348e177f831c2394768551
title: Use Regular Expressions to Validate Email Addresses
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/using_regular_expressions_to_validate_email_addresses.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/using_regular_expressions_to_validate_email_addresses.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c5588b0f67ce9662229e3db7b4ae021dce1d0cae6e5f83cdc18254f429fe0b19
products:
  - Marketing Cloud Engagement
---
# Use Regular Expressions to Validate Email Addresses

Before you send email by using the API, use regular expressions (regex) to perform basic validation of the email addresses of your subscribers. This basic test helps reduce the number of messages you send to email addresses that aren’t valid.

**important:** Regex is a fast but basic method of detecting invalid email addresses. Don’t use it as your only method of detecting invalid addresses.

## Basic Email Validation Regex

This regular expression performs two simple but essential checks:

- Verifies that the address contains only one @ character.
- Verifies that the address contains a domain and a top-level domain (TLD). The address can also include subdomains.

```
/^[^\s@]+@[^\s@]+\.[^\s@]+$/
```

Remove email addresses that fail this basic validation from your lists.

## Email Validation Libraries

After you remove the addresses that fail the basic regex validation, it’s a good idea to use an email validation library to test the remaining addresses.

Most programming languages have several packages that you can use to validate email addresses, and some even include built-in classes that handle this process. Examples of these validation packages include:

- .NET: [MailAddress class](https://learn.microsoft.com/en-us/dotnet/api/system.net.mail.mailaddress?view=netframework-4.8.1)
- Java: [EmailValidator class](https://commons.apache.org/proper/commons-validator/apidocs/org/apache/commons/validator/routines/EmailValidator.html)
- Python: [email-validator library](https://pypi.org/project/email-validator/)
- JavaScript: [email-addresses package](https://www.npmjs.com/package/email-addresses)
