---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: adedb974d6fd6ac3e193537e0dc959af735a45ab3341e1b8a4ad4a7734b12fcd
title: New and Changed Object for Revenue Cloud for Communications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_comms_new_and_changed_objects_for_rev_cloud_for_comms.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_comms_new_and_changed_objects_for_rev_cloud_for_comms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ce8c2bd22820b0163e41ba9a080e08f3c8a312968f632c84830151f59c2e841b
description: Do more with the new and changed objects in Revenue Cloud for Communications.
products:
  - Cross Cloud
release: "264"
---
# New and Changed Object for Revenue Cloud for Communications

Do more with the new and changed objects in Revenue Cloud for Communications.

Specify the product relationship rule between products or product classifications

Use the new ProductRelationshipRule object.

Specify the relationship action for the quote line item relationship record

Use the new RelationshipAction field on the existing QuoteLineRelationship object.

Specify the product relationship rule associated with the quote line item relationship

Use the new ProductRelationshipRule field on the existing QuoteLineRelationship object.

Specify the product relationship rule action on the order line item

Use the new RelationshipAction field on the existing OrderItemRelationship object.

Specify the product relationship rule associated with the order line item

Use the new ProductRelationshipRule field on the existing OrderItemRelationship object.

Specify the product relationship rule associated with the asset

Use the new ProductRelationshipRule field on the existing AssetRelationship object.

Specify the promotion benefit period dates, commitment end date, action type, and applied adjustment amount for the cart item price adjustment record

Use the new AdjCommitmentEndDateTime, AdjEffectiveStartDateTime, AdjEffectiveEndDateTime, AdjustmentAction, and AppliedAdjustmentAmount fields on the existing CartItemPriceAdjustment object.

Specify the promotion benefit period dates, commitment end date, action type, and applied adjustment amount for the quote line price adjustment record

Use the new AdjCommitmentEndDateTime, AdjEffectiveStartDateTime, AdjEffectiveEndDateTime, AdjustmentAction, and AppliedAdjustmentAmount fields on the existing QuoteLinePriceAdjustment object.

Specify the promotion benefit period dates, commitment end date,and applied adjustment amount for the asset action price adjustment record

Use the new AdjCommitmentEndDateTime, AdjEffectiveStartDateTime, AdjEffectiveEndDateTime, and AppliedAdjustmentAmount fields on the existing AssetActionSrcPriceAdjustment object.

Specify the promotion benefit period dates, commitment end date, action type, and applied adjustment amount for the order item adjustment record

Use the new AdjCommitmentEndDateTime, AdjEffectiveStartDateTime, AdjEffectiveEndDateTime, AdjustmentAction, and AppliedAdjustmentAmount fields on the existing OrderItemAdjustmentLineItem object.