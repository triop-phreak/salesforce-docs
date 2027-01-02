---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9d968f4fdd521db157d3367a178fb0b8a4f78f7d1a4fa2e3b88c8c2076e704d7
title: Binary Data Type
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/datatype/binary.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/binary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ec5281d05e6241509a7720214624b667c86c3272263c8c6cbd7ab421e83c58c6
products:
  - Data 360
---
# Binary Data Type

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API

The `bytes` data type allows the storage of binary strings.

A binary string is a sequence of octets (or bytes). Binary strings differ from character strings in two ways.

- Binary strings can store octets of value zero and other non-printable octets.
- Operations on binary strings process the actual bytes. Processing of character strings depends on locale settings.

Use binary strings to store raw byte data and use character strings to store text.

Data 360 SQL provides these aliases for the `bytes` type.

- `bytea`
- `blob`
- `varbinary`

The input format is different from `bytes`, but the provided functions and operators are mostly the same.

## Bytes Hex Format

The `bytes` type supports input and output by using the hex format.

The hex format encodes binary data as two hexadecimal digits per byte, the most significant nibble first. The sequence `\x` precedes the string. To escape the backslash character, use `\\x`. For input, the hexadecimal digits can be either upper or lower case.

Example:

```sql
    SELECT '\xDEADBEEF'::bytea;
```
