---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 52d6393e985f5b203248ed2743e4069164535eba72574dea7877c78acfbc28a0
title: Utility Calls
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/utils/utility-calls.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/utility-calls.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 207aeb512dce060366e230ed4e8f007115c31cd7218c8a0662bd396d35e4dda1
products:
  - Salesforce Platform
---

# Utility Calls

This topic describes API calls that your client applications can invoke to obtain the system timestamp, user information, and change user passwords.

**note:** For a list of Apex-related calls, see [Apex-Related Calls](https://developer.salesforce.com/docs/platform/api/calls/call-apex-list.md), for a list of core calls, see [Core Calls](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-list.md), and for a list of describe calls, see [Describe Calls](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-list-describe.md).

The following table lists the API utility calls described in this topic:

| Task / Call                                                        | Description                                                                                                                                                                                                                            |
| ------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [`getServerTimestamp()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-getservertimestamp.md)   | Retrieves the current system timestamp from the API.                                                                                                                                                                                   |
| [`changeOwnPassword()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-changeownpassword.md)     | Allows users to change their own passwords.                                                                                                                                                                                            |
| [`getUserInfo()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-getuserinfo.md)                 | Retrieves personal information for the user associated with the current session.                                                                                                                                                       |
| [`match()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-match.md)                             | Evaluates sObjects provided as an input for matches among Leads, using the matching rule specified in the input MatchOptions. This call can be used only with the Standard Matching Rule for Leads on Accounts.                        |
| [`renderEmailTemplate()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-renderemailtemplate.md) | Replaces merge fields in text bodies of email templates with values from Salesforce records, even for polymorphic fields. The email template bodies and their corresponding `whoId` and `whatId` values are specified in the argument. |
| [`resetPassword()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-resetpassword.md)             | Changes a user’s password to a system-generated value.                                                                                                                                                                                 |
| [`sendEmail()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-sendemail.md)                     | Immediately sends an email message.                                                                                                                                                                                                    |
| [`sendEmailMessage()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-send-email-message.md)     | Immediately sends up to 10 draft email messages.                                                                                                                                                                                       |
| [`setPassword()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-setpassword.md)                 | Sets the specified user’s password to the specified value.                                                                                                                                                                             |

## Samples

The samples in this section are based on the enterprise WSDL file. They assume that you have already imported the WSDL file and created a connection. To learn how to do so, see the [Quick Start](https://developer.salesforce.com/docs/platform/api/quickstart/sforce-api-quickstart-steps.md) tutorial.
