---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e76d7443308a436f240fe3f8758bb9cbf9f9f533b1eac3ed19709a1b8d54e7f3
title: Comments
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/langcon/langcon-apex-expressions-comments.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-expressions-comments.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3e03671a3f9ccce47d89e9e23f3fbc1f5caff970d671f990c2f61e91fa10df3f
products:
  - Salesforce Platform
---

# Comments

Both single and multiline comments are supported in Apex code.

**tip:** We recommend using the standardized ApexDoc comment format to increase code readability, collaboration, and long-term maintainability. For the full specifications, see[ Document Your Apex Code](https://developer.salesforce.com/docs/platform/apex-dev/references/doc/apex-doc-intro.md).

- To create a single line comment, use `//`. All characters on the same line to the right of the `//` are ignored by the parser. For example:

  

  ```apex
  Integer i = 1; // This comment is ignored by the parser
  ```

- To create a multiline comment, use `/*` and `*/` to demarcate the beginning and end of the comment block. For example:

  

  ```apex
  Integer i = 1; /* This comment can wrap over multiple
                    lines without getting interpreted by the
                    parser. */
  ```
