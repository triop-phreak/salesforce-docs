---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 88f075d9bde1d8b1f06e4d0378eef3be89689f47cde6c940c5ae60ba63e187ab
title: Define Restricted Words
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dm_restrict_words_general.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dm_restrict_words_general.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3e363bee799f6291f8e3ed163fd2db3a80bba4741ef25064fa935d6049d35ff0
description: Define a list of words that, when detected in Distributed Marketing rich or plain text areas, automatically disable sending through Distributed Marketing. You can define specific words to restrict, and you can use standard regular expressions to prevent business users from sending information that’s deemed sensitive, such as account numbers.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Define Restricted Words

Define a list of words that, when detected in Distributed Marketing rich or plain text areas, automatically disable sending through Distributed Marketing. You can define specific words to restrict, and you can use standard regular expressions to prevent business users from sending information that’s deemed sensitive, such as account numbers.

Keep these considerations in mind when defining restricted words:

- Words must be alphanumeric characters. Punctuation and special characters aren't supported.
- Separate words by new lines, commas, or spaces.
- Words are case insensitive.
- The word limit is approximately 900,000 words, or about 6 million characters, including the delimiters in the .csv file.

- **[Enter Restricted Words or Regular Expressions Manually](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_enter_rest_words.htm&release=264.0.0&type=5)**  
    You can manually enter restricted words and standard regular expressions for Distributed Marketing.
- **[Upload a List of Restricted Words or Regular Expressions](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_upload_word_list.htm&release=264.0.0&type=5)**  
    You can upload a list of restricted words. Enter at least one restricted word manually to enable this option.