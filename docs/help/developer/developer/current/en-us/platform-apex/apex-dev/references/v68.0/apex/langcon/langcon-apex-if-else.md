---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 53d69cad9a0363fb54a86026f677773f61e40e625b23507bcd03be3b53ea77ac
title: Conditional (If-Else) Statements
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/langcon/langcon-apex-if-else.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-if-else.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7fc25498b49a5990e11e7621d603e048a19f88ea33624863128f1f080dc4e24f
products:
  - Salesforce Platform
---

# Conditional (If-Else) Statements

The conditional statement in Apex works similarly to Java.



```apex
if ([Boolean_condition]) {
    // Statement 1
} else {
    // Statement 2
}
```

The `else` portion is always optional, and always groups with the closest `if`. For example:



```apex
Integer x, sign;
// Your code
if (x <= 0) if (x == 0) sign = 0; else sign = -1;
```

is equivalent to:



```apex
Integer x, sign;
// Your code
if (x <= 0) {
    if (x == 0) {
           sign = 0;
    } else  {
           sign = -1;
    }
}
```

Repeated `else if` statements are also allowed. For example:



```apex
if (place == 1) {
    medal_color = 'gold';
} else if (place == 2) {
    medal_color = 'silver';
} else if (place == 3) {
    medal_color = 'bronze';
} else {
    medal_color = null;
}
```
