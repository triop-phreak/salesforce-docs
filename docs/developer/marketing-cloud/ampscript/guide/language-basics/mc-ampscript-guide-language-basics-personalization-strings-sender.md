---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 457fff61b4ff21dd67caf78fad67741b060fc0ef9ef6e05e380a38f25361f5a5
title: AMPscript Personalization Strings Related to the Sender
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/ampscript/guide/language-basics/mc-ampscript-guide-language-basics-personalization-strings-sender.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/guide/mc-ampscript-guide-language-basics-personalization-strings-sender.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 10f4ae7634f48837b812418193a4da732ce09663dafa560364c73ac763bba2eb
products:
  - Marketing Cloud Engagement
---
# AMPscript Personalization Strings Related to the Sender

AMPscript includes several strings that you can use to personalize the messages that you send to your subscribers. For a complete list of supported strings, see [Personalization Strings in Email Studio](https://help.salesforce.com/s/articleView?language=en_US&id=mc_es_available_personalization_strings.htm).

## Commonly Used Strings

This table shows some of the most commonly used strings related to the sender of the message.

| String                                                                                                    | Description                                                                                                                                                                                                           | Example                                                                                |
| --------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| `memberid`                                                                                                | Your account ID (MID).                                                                                                                                                                                                | 98765                                                                                  |
| `replyname`                                                                                               | Your reply name, as defined in your account settings.                                                                                                                                                                 | NTO Support                                                                            |
| `replyemailaddress`                                                                                       | Your reply email address.                                                                                                                                                                                             | reply-to@example.com                                                                   |
| `member_busname`, `member_addr`, `member_city`, `member_state`, `member_postalcode`, and `member_country` | The data entered in the Address in Email Footer fields located in your Account Information workspace. If you're creating an email based on a standard template, this data is included by default in the email footer. | Northern Trail Outfitters, 415 Mission Street, San Francisco, CA, 94105, United States |

## See Also

- [Personalization Strings Related to the Recipient](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/guide/mc-ampscript-guide-language-basics-personalization-strings-recipient.md)
- [System Time and Date Strings](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/guide/mc-ampscript-guide-language-basics-personalization-strings-system.md)
