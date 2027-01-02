---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 473e82842f2434015dfafcc65524bc3b4396c6759430e12dbf01e7c221b57a5e
title: "Relations Without PCG: Follow Order in Constraints"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/constraint-modeling-language/cml-best-practice-relation-order.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-best-practice-relation-order.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6ddc821df52c1a8441491ccd9622ed2dbe6382f2d26de0e69a3e7a41622c35c1
products:
  - Revenue Cloud
---

# Relations Without PCG: Follow Order in Constraints

Order of relations matters for constraint evaluation. Specify the relations used in the left side of the constraints first.

Order of relations matter for constraint evaluation. Specify the relations used in the LHS of the constraints first, followed by those in the RHS.

To set the processing order of relationships explicitly, use the `sequence` annotation. See [Virtual Root Relationships: Avoid Overlapping Types and Set the Sequence](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-best-practice-virtual-root-relations.md).
