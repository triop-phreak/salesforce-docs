---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: edbbe858e750b739e2dcc426d495de4545cf9fae6f227b86d4354a3ec4907ff1
title: Configure Rating Engine for Property using Expression Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_configure_rating_engine_for_property_using_expression_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_configure_rating_engine_for_property_using_expression_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5469369be5b617e0169cdd7961cf9bddd96315b45d54f52d8fc4b9f35d1aff94
description: The rating engine for Homeowners (HO3) and Renters (HO4) products is reconfigured to work with expression sets and decision matrices.
products:
  - Insurance
release: "264"
---
# Configure Rating Engine for Property using Expression Sets

The rating engine for Homeowners (HO3) and Renters (HO4) products is reconfigured to work with expression sets and decision matrices.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note From Summer '22 onwards, the homeowners and renters products will use Business Rule Engine components for rating premiums. The existing customers can still use calculation procedures and decision matrices as rating engine.

**Where:** Available in Summer '22 and later releases

**Who:** This feature is available to users who have Property and Casualty Application.

**How:** The homeowners rating procedure for Property and Casualty Application is built using the PropertyRating Integration Procedure. You can find this OmniScript in OmniStudio Integration Procedures under:

- Type: insRating
- Subtype: propertyOwner
- Name: PropertyRating

Renters rating procedure for Property and Casualty Application is built using the PropertyRentersRating Integration Procedure. You can find this OmniScript in OmniStudio Integration Procedures under:

- Type: insRating
- Subtype: propertyRenter
- Name: PropertyRentersRating