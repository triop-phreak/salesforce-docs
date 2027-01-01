---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4c05379808a83fa6d870fccd18c721df91886c5a02ed35283b43c7d2fcdc2e87
title: Considerations and Validations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_considerations_adaptive_ui.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_considerations_adaptive_ui.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e7dcd06888369c0669b9780bb0eae554c692249132bdb2c82f1d92612e42f970
description: Understand how the Adaptive UI framework handles permission gaps and fallback behaviors to maintain seamless mobile app execution.
products:
  - Consumer Goods
release: "264"
---
# Considerations and Validations

Understand how the Adaptive UI framework handles permission gaps and fallback behaviors to maintain seamless mobile app execution.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

If a user lacks the necessary permissions or if other enablement conditions aren’t met for the Adaptive UI, the framework uses a strict fallback mechanism so that the app continues to function smoothly. Here’s what happens based on how the screen is configured.

## Fallback Options

- Standard Fallback: If `UIDescriptionLumina` and legacy `UIDescription` are both present, the system gracefully falls back to launching the standard legacy UI when permissions or conditions are not met.
- Unsupported Screen Fallback: If a process routes to an Adaptive-only screen without a legacy fallback, it renders a minimal page displaying: "This screen is not supported in the current user experience."