---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: acb830217f3061b95e61cde70ca64f71b55184544710e11c6231f8b7a2bd34e4
title: Revert Overrides
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/c360_a_sl_revert_overrides.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_revert_overrides.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: be73eb37cb06482186f3a7ae6ef4defe6fabaa889c4529f7dde908007cfdefac
description: Learn how to reconnect semantic definitions to an associated base model. This action reverts the semantic definition back to the current value of the base model. It doesn't delete the extended model.
products:
  - Data 360
release: "264"
---
# Revert Overrides

Learn how to reconnect semantic definitions to an associated base model. This action reverts the semantic definition back to the current value of the base model. It doesn't delete the extended model.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions supported by <span>Data 360</span>. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank"><span>Data 360</span> edition availability</a>.</td></tr></tbody></table>

**Before you begin**: Confirm you have an extended model which has an override you want to revert.

To revert an override and resume automatic updates from the base model:

1. In the Semantic Model builder, locate the overridden property or semantic definition.
2. Click the override icon (if it appears).
3. In the Property Overridden dialog, click **Revert**.
    
    With the override removed, the property or semantic definition reconnects to the base model and receives future updates automatically. Confirm that the **Override** indicator icon no longer appears.