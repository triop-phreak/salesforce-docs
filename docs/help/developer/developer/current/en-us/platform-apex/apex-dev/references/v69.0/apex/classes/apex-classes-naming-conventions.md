---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 68eabed472cfa3128215748b567d0cfdcf1044423aa03a938fd70e43cc54df80
title: Naming Conventions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/classes/apex-classes-naming-conventions.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-naming-conventions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4f3b163513efde5f74ef881785a18c11ae2078585bc03d8363cbf20f83f0824f
products:
  - Salesforce Platform
---

# Naming Conventions

We recommend following Java standards for naming, that is, classes start with a capital letter, methods start with a lowercase verb, and variable names should be meaningful.

It is not legal to define a class and interface with the same name in the same class. It is also not legal for an inner class to have the same name as its outer class. However, methods and variables have their own namespaces within the class so these three types of names do not clash with each other. In particular it is legal for a variable, method, and a class within a class to have the same name.

**See Also**

- [Variables](https://developer.salesforce.com/docs/platform/apex-dev/references/langcon/langcon-apex-variables.md)
