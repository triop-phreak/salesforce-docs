---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 1a28b47318c31cd6aacf944fbc6d3081945d097abdc44b842de826b5c950d2c5
title: Using Match Operations
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexcode/apex_classes_pattern_and_matcher_matching.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_pattern_and_matcher_matching.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: cc743a87635ea746c14220efd4adf10ce128e8a3f0133aada94c5d30367bd1b4
---
# Using Match Operations

A Matcher object performs match operations on a character sequence by interpreting a Pattern.

A Matcher object is instantiated from a Pattern by the Pattern's matcher method. Once created, a Matcher object can be used to perform the following types of match operations:

- Match the Matcher object's entire input string against the pattern using the matches method
- Match the Matcher object's input string against the pattern, starting at the beginning but without matching the entire region, using the lookingAt method
- Scan the Matcher object's input string for the next substring that matches the pattern using the find method

Each of these methods returns a Boolean indicating success or failure.

After you use any of these methods, you can find out more information about the previous match, that is, what was found, by using the following Matcher class methods:

- end: Once a match is made, this method returns the position in the match string after the last character that was matched.
- start: Once a match is made, this method returns the position in the string of the first character that was matched.
- group: Once a match is made, this method returns the subsequence that was matched.