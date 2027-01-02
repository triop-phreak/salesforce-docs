---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 865078e84104d81e2f983d3cad8102558a20226c4036c19f2eea28d960749d00
title: Using Match Operations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/integration/apex-classes-pattern-and-matcher-matching.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-pattern-and-matcher-matching.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: abec784bbf2c21bebdd08f03dd3ac1d51bcbbb680543d9e8e086bb6db3fe89c3
products:
  - Salesforce Platform
---

# Using Match Operations

A _Matcher object_ performs match operations on a character sequence by interpreting a Pattern.

A Matcher object is instantiated from a Pattern by the Pattern's `matcher` method. Once created, a Matcher object can be used to perform the following types of match operations:

- Match the Matcher object's entire input string against the pattern using the `matches` method
- Match the Matcher object's input string against the pattern, starting at the beginning but without matching the entire region, using the `lookingAt` method
- Scan the Matcher object's input string for the next substring that matches the pattern using the `find` method

Each of these methods returns a Boolean indicating success or failure.

After you use any of these methods, you can find out more information about the previous match, that is, what was found, by using the following Matcher class methods:

- `end`: Once a match is made, this method returns the position in the match string after the last character that was matched.
- `start`: Once a match is made, this method returns the position in the string of the first character that was matched.
- `group`: Once a match is made, this method returns the subsequence that was matched.
