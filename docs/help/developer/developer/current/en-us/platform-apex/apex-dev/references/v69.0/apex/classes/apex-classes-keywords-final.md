---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1bcbfc06949e734524ecb3bba5a628039096d0f505c4df8b6dacf3d1447dc97b
title: Using the final Keyword
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/classes/apex-classes-keywords-final.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-keywords-final.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ecc081ac43ab62e652629feaa14e73a78031d04a93b6e26ec8853730c3e3ac2d
products:
  - Salesforce Platform
---

# Using the final Keyword

Keep in mind these consideration while using the `final` keyword to modify variables.

- Final variables can be assigned a value only once. Static final variables can be initialized in static initialization code blocks or where defined. Member final variables can be initialized in initialization code blocks, constructors, or where defined.
- To define a constant, mark a variable as both `static` and `final`.
- Non-final static variables are used to communicate state at the class level (such as state between triggers). However, they aren’t shared across requests.
- Methods and classes are final by default. You can’t use the `final` keyword in the declaration of a class or method. This means they can’t be overridden. Use the `virtual` keyword if you need to override a method or class.
- You can’t use the `final` keyword with properties.

**See Also**

- [Extended Class Example](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-example.md)
