---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 48a86d4b2b77e8d698ea7f24b46d8d415dc11c1370de50808c41e3fd38a6db8b
title: CIM Subject Areas
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/accelerators-cim/latest/cim-subject-areas.md
canonical_url: https://docs.mulesoft.com/accelerators-cim/latest/cim-subject-areas
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 87e20564a96236ac93d1a4e321d7327106bf33f0105737cf3f5fc5ae2e4dbc23
description: MuleSoft Documentation Site
products:
  - Cloud Information Model
release: "2.0"
latest: true
---
---
product: Cloud Information Model
version: 2.0
is-latest-version: true
---

# CIM Subject Areas

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The model content is organized into domains, or Subject Areas, which represent major business
concepts. Each Subject Area defines one or more Entity Groups, which in turn consist of a related
collection of Entities. Each Entity has a set of Attributes defining the unique characteristics of
the Entity.

## Supported Subject Areas

CIM supports the following subject areas, each of which includes an Entity Relationship Diagram
(ERD). See [Diagram Conventions](#diagram_conventions) for the conventions used in the diagrams.

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><a href="https://docs.mulesoft.com/accelerators-cim/latest/cim-finance">Finance</a></p></td><td><p>Entities related to finances, such as payments and payment methods.</p></td></tr><tr><td><p><a href="https://docs.mulesoft.com/accelerators-cim/latest/cim-fulfill">Fulfill</a></p></td><td><p>Entities related to the fulfillment of goods and services, such as shipments.</p></td></tr><tr><td><p><a href="https://docs.mulesoft.com/accelerators-cim/latest/cim-market">Market</a></p></td><td><p>Entities related to the marketing and promotion of goods and services, such as individuals, customers, and suppliers.</p></td></tr><tr><td><p><a href="https://docs.mulesoft.com/accelerators-cim/latest/cim-produce">Produce</a></p></td><td><p>Entities related to actual goods and services, such as products and catalogs.</p></td></tr><tr><td><p><a href="https://docs.mulesoft.com/accelerators-cim/latest/cim-sell">Sell</a></p></td><td><p>Entities related to the selling of goods and services, such as sales orders and channels.</p></td></tr><tr><td><p><a href="https://docs.mulesoft.com/accelerators-cim/latest/cim-setup">Setup</a></p></td><td><p>Entities related to technical resources and artifacts.</p></td></tr></tbody></table>

## Diagram Conventions

The diagrams included in each subject group show the entities and relationships defined within that
group. Relationships to entities defined in other subject areas are also provided for context. The
following table summarizes the conventions used to indicate the status of each entity.

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Symbol</th><th>Entity Status</th><th>Description</th></tr></thead><tbody><tr><td><p><span><img src="https://docs.mulesoft.com/accelerators-cim/latest/_images/defined-group-entity.png" alt="" width="50%"></span></p></td><td><p>Defined Group Entity</p></td><td><p>An entity in the current group that has a concrete definition.</p></td></tr><tr><td><p><span><img src="https://docs.mulesoft.com/accelerators-cim/latest/_images/undefined-group-entity.png" alt="" width="50%"></span></p></td><td><p>Undefined Group Entity</p></td><td><p>An entity belonging to the current group that does not have a concrete definition.</p></td></tr><tr><td><p><span><img src="https://docs.mulesoft.com/accelerators-cim/latest/_images/defined-external-entity.png" alt="" width="50%"></span></p></td><td><p>Defined External Entity</p></td><td><p>An entity defined in a different entity group or subject area.</p></td></tr><tr><td><p><span><img src="https://docs.mulesoft.com/accelerators-cim/latest/_images/undefined-external-entity.png" alt="" width="50%"></span></p></td><td><p>Undefined External Entity</p></td><td><p>An entity belonging to a different group or subject area that has not been defined.</p></td></tr></tbody></table>

## See Also

- [CIM Overview](https://docs.mulesoft.com/accelerators-cim/latest/)

- [CIM Design Elements](https://docs.mulesoft.com/accelerators-cim/latest/cim-design-elements)

- [CIM Usage Guide](https://docs.mulesoft.com/accelerators-cim/latest/cim-usage-guide)
