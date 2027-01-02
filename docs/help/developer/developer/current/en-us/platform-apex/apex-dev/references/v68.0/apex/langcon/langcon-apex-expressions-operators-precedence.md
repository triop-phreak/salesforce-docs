---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8a88a3fe932a156580f0562312212cfff231291aca03213e8ed1e4f55d57ef18
title: Operator Precedence
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/langcon/langcon-apex-expressions-operators-precedence.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-expressions-operators-precedence.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1ceb06b85d8c59a9bcefa9335d4ddc968db0504ee03179f391055b366c4ca7fc
products:
  - Salesforce Platform
---

# Operator Precedence

Operators are interpreted in order, according to rules.

Apex uses the following operator precedence rules:

| Precedence | Operators                       | Description                                                        |
| ---------- | ------------------------------- | ------------------------------------------------------------------ |
| 1          | `{} () ++ --`                   | Grouping and prefix increments and decrements                      |
| 2          | `~ ! -x +x (type) new`          | Unary operators, additive operators, type cast and object creation |
| 3          | `* /`                           | Multiplication and division                                        |
| 4          | `+ -`                           | Addition and subtraction                                           |
| 5          | `<< >> >>>`                     | Shift Operators                                                    |
| 6          | `< <= > >= instanceof`          | Greater-than and less-than comparisons, reference tests            |
| 7          | `== !=`                         | Comparisons: equal and not-equal                                   |
| 8          | `&`                             | Bitwise AND                                                        |
| 9          | `^`                             | Bitwise XOR                                                        |
| 10         | `\|`                            | Bitwise OR                                                         |
| 11         | `&&`                            | Logical AND                                                        |
| 12         | `\|\|`                          | Logical OR                                                         |
| 13         | `??`                            | Null Coalescing                                                    |
| 14         | `?:`                            | Ternary                                                            |
| 15         | `= += -= *= /= &= <<= >>= >>>=` | Assignment operators                                               |
