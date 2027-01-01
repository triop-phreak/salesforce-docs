---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ea4764b78321701e43cd8ecfa1dcb79231195e8cdf166f80a4b8a706e2d29ecb
title: Key Terms in Linear Relationships
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_linear_relationships_essentials.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_linear_relationships_essentials.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 418a9ca0ec42cebb143b324f62d204274aa857558638ca1cfbfbfa130a3a2011
description: Review the key terms, objects, and concepts for linear relationships in Revenue Cloud for Communications.
products:
  - Communications
release: "264"
---
# Key Terms in Linear Relationships

Review the key terms, objects, and concepts for linear relationships in Revenue Cloud for Communications.

Relies On Rule

A rule stating that a source product relies on a related product. For example, a VoIP service relies on internet access.

Source Product

The product that relies on another product (the dependent product).

Related Product

The product that a source product relies on (the product being depended on).

Target Product

Another name for the related product. It's the product at the target end of a Relies On rule, the one the source product relies on.

Source Classification

A product classification used as the source of a Relies On rule. The rule then applies to every product in that classification, instead of to a single source product.

Target Classification

A product classification used as the target (related) product of a Relies On rule. The source product can then rely on any product within that classification, instead of a single related product.

Forward Cardinality

The number of related products that a source product requires, expressed as a minimum and a maximum.

Minimum Cardinality

Sets whether the relationship is optional or mandatory. A minimum of 0 means optional. A minimum of 1 or higher means mandatory.

Maximum Cardinality

The largest number of related products that you can link to one source product. The highest value is 10.

Circular Dependency

Two products that rely on each other directly. Salesforce doesn't allow circular dependencies. For example, if Product A relies on Product B, you can't create a rule where Product B relies on Product A.

Automatic Linking

When you add a source product and the cart already contains exactly one eligible related product for the same recipient, Salesforce creates the link for you. Salesforce evaluates the link once, after the save completes.

Related Assets

The assets that a given asset relies on. These assets appear next to that asset in the asset table.