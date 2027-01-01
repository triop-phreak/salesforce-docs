---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a1b87e1f8f7db39ed2156280d1f2ec4147f126a9fb0afeea558e14cb38384172
title: Decompose and Fulfill Ramp Deals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dro_ramp_deal_decomposition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dro_ramp_deal_decomposition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 81947618089964ad4a8bb07b390bd90fb65c0844fa923bc260ba1705cefd1a5c
description: Use Dynamic Revenue Orchestrator (DRO) to decompose, orchestrate, and assetize ramp deal orders across time segments. DRO sequences fulfillment steps, creates fulfillment assets, and processes amendments based on each segment's effective dates and values. A ramp deal contains standalone order line items divided into time segments whose price, quantity, discount, and other attributes can vary.
products:
  - Revenue Cloud
release: "264"
---
# Decompose and Fulfill Ramp Deals

Use Dynamic Revenue Orchestrator (DRO) to decompose, orchestrate, and assetize ramp deal orders across time segments. DRO sequences fulfillment steps, creates fulfillment assets, and processes amendments based on each segment's effective dates and values. A ramp deal contains standalone order line items divided into time segments whose price, quantity, discount, and other attributes can vary.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Ramp Deal Decomposition

DRO decomposes each ramp segment into fulfillment order line items (FOLIs). The subscription, term, and quantity defined in a segment determine the FOLIs generated for that period. When time-awareness is on, DRO maps the FOLIs and Fulfillment Asset State Period records to each segment's effective dates. As a result, a change to one segment updates only that period.

For more information about time-aware behavior, see [Order Fulfillment With Time-Awareness](https://help.salesforce.com/s/articleView?id=ind.dro_time_aware_fulfillment.htm&release=264.0.0&type=5 "Manage complex, multi-year subscription lifecycles by using time-awareness in fulfillment assets. Instead of using a static snapshot of an asset, time-awareness aligns orchestration with the effective dates of each change, so that additions, cancellations, and renewals of backdated and future-dated orders update only the assets that change in that period.").

## Ramp Deal Orchestration

DRO sequences fulfillment steps chronologically across ramp segments according to the configured dependencies and scopes. For example, steps for the first year run before steps for the second year. DRO also resolves dependencies across time segments to prevent fulfillment plans from stalling and to support multiyear subscription provisioning. To sequence fulfillment across ramp segments, configure the fulfillment steps and dependencies with the scopes required by your fulfillment design. The configured scopes determine which fulfillment order line items a step processes and how dependencies connect steps within and across segments.

For more control over execution timing, see [Configure Steps for Future Execution](https://help.salesforce.com/s/articleView?id=ind.dro_configure_steps_for_future_execution.htm&release=264.0.0&type=5 "Fulfillment designers can configure the steps to be executed at a future date and time. They can set a delay for the execution of steps based on the start date of the source line item, the execution time of the previous steps, or a custom date based on a context definition field.").

## Ramp Deal Assetization

Assetize Ramp Deal Orders DRO handles assetization for ramp deal orders based on whether time awareness is on.

When time awareness is on, DRO constructs a fulfillment asset timeline using each ramp segment's effective dates and values. It creates a Fulfillment Asset State Period (FASP) for every segment using its corresponding fulfillment order line item as the source. If an amendment alters the order timeline, DRO supersedes the affected FASPs and creates updated FASPs to reflect the new dates, quantities, and attributes.

When time awareness is off, DRO processes fulfillment order line items using standard, time-agnostic assetization rules without constructing a FASP timeline. Segment effective dates do not establish separate asset state periods.

By using a staged assetize step, DRO creates assets during fulfillment plan execution rather than waiting until the plan fully completes. This step keeps asset creation aligned with delivery and revenue-recognition schedules for multiyear deals. The staged assetize step supports ramped products sourced from order line items or fulfillment order line items. DRO uses the product's ramp segments as source line items to create assets and asset state periods during execution.

Staged assetization of ramp segments is supported only for time-aware fulfillment assets. Commercial assetization requires all segments of a multisegment ramp to be assetized together. For source behavior, limitations, and setup information, see [Staged Assetize Step](https://help.salesforce.com/s/articleView?id=ind.dro_staged_assetize_step.htm&release=264.0.0&type=5 "Use a staged assetization step to assetize standalone products or product bundles while other order line items are in process.").

## Ramp Deal Asset Amendment

When you amend a ramped asset, DRO detects time-based changes, generates fulfillment order line items with the applicable actions, and updates the related fulfillment assets during technical assetization. You can make these changes to a ramped asset:

- Add one or more segments during an amendment. A new segment can retain the quantity and attributes of the previous segment or use different values.
- Cancel the last segment or multiple future segments. Cancellation sets the quantity of each canceled segment to 0. You can't cancel a segment that falls between two existing segments.

DRO fulfills these amendments whether or not time-awareness is on.

For information about how additions, cancellations, and other dated changes affect fulfillment assets, see [Considerations for Backdated Changes in Dynamic Revenue Orchestrator](https://help.salesforce.com/s/articleView?id=ind.dro_considerations_for_backdated_changes_in_dynamic_revenue_orchestrator.htm&release=264.0.0&type=5 "Review how Dynamic Revenue Orchestrator (DRO) decomposes and orchestrates backdated amend, renew, and cancel orders and rolls back amend and renew orders. Understand the behavior and constraints when time-awareness isn't turned on.").