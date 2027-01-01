---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 62360a510cbc5fda07a4f892f033bbc49ed1a8618956d7a144ad5b64e35ada07
title: Attribute Propagation for Pricing in Linear Relationships
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/attribute_propagation_for_pricing_in_linear_relationships.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.attribute_propagation_for_pricing_in_linear_relationships.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 370a467b0b2821a4541eddbf963ce8d3a28801f193a56c97e69e9737a7c1b687
description: Attribute Propagation allows attribute values from the target product instance to be propagated to the source product instance, enabling their use in pricing calculations. The user can define how propagation occurs at runtime by using a specific syntax when creating the product relationship.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Attribute Propagation for Pricing in Linear Relationships

Attribute Propagation allows attribute values from the target product instance to be propagated to the source product instance, enabling their use in pricing calculations. The user can define how propagation occurs at runtime by using a specific syntax when creating the product relationship.

![set up attribute propagation](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/set_up_attribution_propagation.png)

Possible Actions:

- COPY: Copies attribute values from target line items to source line item when a line item relationship exists.
- SUM: Sums attribute values from target line items to the source line item when a line item relationship exists.
- REFER: References attribute values from target line items in Attribute Based Pricing for the source line item when a line item relationship exists, without copying the values.

## Attribute Propagation Syntax

During design time, when you design the Relies On relationship, the attribute propagation rules are stored in Action Parameters. Here's the syntax to define attribute propagation.

 
| Attribute Propagation Use Case | Action Parameter Syntax to use |
| --- | --- |
| Copy attribute values when the attribute code is the same in both the source and target product instances. | COPY(ATTR\_CODE) |
| Copy attribute values when the attribute codes are different in the source and target product instances. | COPY(SOURCE\_ATTR\_CODE:TARGET\_ATTR\_CODE) |
| Sum up attribute values when the attribute code is the same in both the source and target product instances. | SUM(ATTR\_CODE) |
| Sum up attribute values when the attribute codes are different in the source and target product instances. | SUM(SOURCE\_ATTR\_CODE:TARGET\_ATTR\_CODE) |
| Refer attribute values for Pricing | REFER(ATTR\_CODE1, ATTR\_CODE2) |
| Use a combination of action propagation actions as shown in the example. | COPY(ATTR\_CODE),SUM(SOURCE\_ATTR\_CODE;TARGET\_ATTR\_CODE),REFER(ATTR\_CODE) |

![Example of action parameter](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/Example_of_action_parameter.png)

The product admin can define the attribute propagation logic for any product relationship that uses the Relies On type. Attribute propagation is based on the relationship between the source and target product instances, where attributes from the related (target) product are mapped to the source product's attributes.Attribute values are propagated according to the attribute propagation definitions and the EPC setup, assuming a Relies On relationship exists between the product instances.

- Quote and Order Context: Attribute propagation occurs in the context of both Quotes and Orders, based on the respective Relies On relationship records.
- Latest Relationship Instance: Attributes are always propagated from the latest instance of the relationship.

## Attribute Propagation Setup

To activate Attribute Propagation, add a new pricing plan step that triggers attribute propagation.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note Note:If Attribute-Based Pricing (ABP) is also configured, ensure the attribute propagation step is placed before any ABP pricing plan steps. This sequence is necessary, so that attributes are propagated from the target to the source before ABP can utilize the propagated values.

If you're creating a linear relationship between products and setting up attribute propagation for pricing within these relationships, you must set up the attribute propagation in the pricing plan first. For more details on creating a linear relationship between products, see [Create a Linear Relationship](https://help.salesforce.com/s/articleView?id=ind.create_a_linear_relationship.htm&release=264.0.0&type=5 "Linear relationships provide a simpler and more flexible ordering experience. For example, product admins can set the relationship type to Relies On to create connections between devices and/or add-ons and a plan, allowing sales agents to easily link them.").

Once the pricing plan is configured, run the Generate EPC Compile Data job to finalize the setup.

![Add a Pricing Plan to activate Attribute Propagation](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/Pricing_plan.png)