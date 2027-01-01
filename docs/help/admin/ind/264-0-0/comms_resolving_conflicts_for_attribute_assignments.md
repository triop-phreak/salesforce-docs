---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5dc4e2ea267aa0868dc0021ef0595ecb072651faf0e9993bb60f2a87fbaf7bf0
title: Resolving Conflicts for Attribute Assignments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_resolving_conflicts_for_attribute_assignments.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_resolving_conflicts_for_attribute_assignments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 95e1289beddc6d50ca5069542631e79e65ceac4a3685850c4bd33d37375debff
description: "Conflicts can occur when attributes are copied across objects. A precedence order determines which attributes are discarded or recreated: Object Type > Product Spec > Product Offer."
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Resolving Conflicts for Attribute Assignments

Conflicts can occur when attributes are copied across objects. A precedence order determines which attributes are discarded or recreated: _Object Type > Product Spec > Product Offer_.

When attributes are copied across objects, the following cases how the precedence order determines the attributes to copy.

- Object Type to Product Spec — Object Type attributes replace Product Spec's attributes, for example, the Product Spec receives attributes from Object Type plus any Attributes added directly to the Product Spec.
- Product Spec to Product Offer — Product Spec attributes replace Product Offer attributes, for example, Product Offer receives attributes from Prod Spec plus any Attributes added directly to the Offer.
- Object Type to Product Offer — Object Type attributes replace Product Offer attributes, for example, with a Product Offer with no Prod Spec, the Offer receives attributes from Object Type plus any Attributes added directly to the Offer.