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

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><a href="cim-finance">Finance</a></p></td><td><p>Entities related to finances, such as payments and payment methods.</p></td></tr><tr><td><p><a href="cim-fulfill">Fulfill</a></p></td><td><p>Entities related to the fulfillment of goods and services, such as shipments.</p></td></tr><tr><td><p><a href="cim-market">Market</a></p></td><td><p>Entities related to the marketing and promotion of goods and services, such as individuals, customers, and suppliers.</p></td></tr><tr><td><p><a href="cim-produce">Produce</a></p></td><td><p>Entities related to actual goods and services, such as products and catalogs.</p></td></tr><tr><td><p><a href="cim-sell">Sell</a></p></td><td><p>Entities related to the selling of goods and services, such as sales orders and channels.</p></td></tr><tr><td><p><a href="cim-setup">Setup</a></p></td><td><p>Entities related to technical resources and artifacts.</p></td></tr></tbody></table>

## Diagram Conventions

The diagrams included in each subject group show the entities and relationships defined within that
group. Relationships to entities defined in other subject areas are also provided for context. The
following table summarizes the conventions used to indicate the status of each entity.

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Symbol</th><th>Entity Status</th><th>Description</th></tr></thead><tbody><tr><td><p><span><img src="_images/defined-group-entity.png" alt="" width="50%"></span></p></td><td><p>Defined Group Entity</p></td><td><p>An entity in the current group that has a concrete definition.</p></td></tr><tr><td><p><span><img src="_images/undefined-group-entity.png" alt="" width="50%"></span></p></td><td><p>Undefined Group Entity</p></td><td><p>An entity belonging to the current group that does not have a concrete definition.</p></td></tr><tr><td><p><span><img src="_images/defined-external-entity.png" alt="" width="50%"></span></p></td><td><p>Defined External Entity</p></td><td><p>An entity defined in a different entity group or subject area.</p></td></tr><tr><td><p><span><img src="_images/undefined-external-entity.png" alt="" width="50%"></span></p></td><td><p>Undefined External Entity</p></td><td><p>An entity belonging to a different group or subject area that has not been defined.</p></td></tr></tbody></table>

## See Also

- [CIM Overview](./)

- [CIM Design Elements](cim-design-elements)

- [CIM Usage Guide](cim-usage-guide)
