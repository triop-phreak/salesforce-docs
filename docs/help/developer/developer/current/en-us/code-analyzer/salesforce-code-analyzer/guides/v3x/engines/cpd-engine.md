---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ae13ebcb9be2de6b336721b9820f3b59aef22b97a444ed0cc5b0b7ae7e4b2319
title: CPD (Retired)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/code-analyzer/salesforce-code-analyzer/guides/v3x/engines/cpd-engine.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-code-analyzer/guide/cpd-engine.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 25b3c3fdc9396bbbada28db9291496c565d19c5e1bc26161b0d47f96c1980a52
products:
  - Salesforce Platform
---
# CPD (Retired)

Shipped with PMD, CPD helps identify blocks of duplication across files.

## How can you use CPD through Salesforce Code Analyzer?

By default, the CPD engine isn’t enabled and isn’t run with a generic `scanner run` command. To specifically invoke CPD, you use the `--engine` option, like this:

```
    sf scanner run --target /some/path --engine cpd
```

## Interpreting the Violation Message

Because CPD returns duplicated code fragments, meaningful output contains more than one file as a part of a group. Salesforce Code Analyzer represents each group by a short checksum of the corresponding code fragment. Every violation message contains this checksum, the number of tokens in the checksum, the total number of occurrences of this duplicated code, and the index of the current occurrence. This information can help you understand the impact of the duplication.

Consider this sample violation thrown from the CPD engine.

```
{
    "line":"1",
    "column":"1",
    "endLine":"39",
    "endColumn":"12",
    "ruleName":"copy-paste-detected",
    "severity":3,
    "message":"c42bf68: 1 of 5 duplication segments detected. 39 line(s), 242 tokens.",
    "category":"Copy/Paste Detected",
    "url":"https://pmd.github.io/latest/pmd_userdocs_cpd.html#refactoring-duplicates"
}
```

The message shows that there are four other duplicated segments in other files. Find these segments by searching for `c42bf68` among the remaining violations detected. The number of lines and tokens in the message shows how large the duplicated block is. The `line`, `column`, `endLine`, and `endColumn` values help identify the actual block of code fragment within the file.

## See Also

- [_PMD Source Code Analyzer Project_: CPD](https://pmd.github.io/latest/pmd_userdocs_cpd.html)
- [_PMD Source Code Analyzer Project_: Why should you care about duplicates?](https://pmd.github.io/latest/pmd_userdocs_cpd.html#why-should-you-care-about-duplicates)
