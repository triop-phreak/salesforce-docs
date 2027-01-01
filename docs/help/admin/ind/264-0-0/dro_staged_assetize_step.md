---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0dc7e99a4484185cc439e9f9cdece746cbdf75f67c1a1f35783600a7ba3c0f0d
title: Staged Assetize Step
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dro_staged_assetize_step.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dro_staged_assetize_step.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4a33c130814f33ddeff6ab7f77c3605497abdd373cb32690d7f9ee4ba6be9cf7
description: Use a staged assetization step to assetize standalone products or product bundles while other order line items are in process.
products:
  - Revenue Cloud
release: "264"
---
# Staged Assetize Step

Use a staged assetization step to assetize standalone products or product bundles while other order line items are in process.

Staged assetization is useful for long-running orders that span hours, days, or weeks. For example, a customer orders a custom website and a domain name. Domain name registration completes quickly, but custom website development requires several weeks. In the meantime, the customer decides to add email hosting to their domain. Because the domain name is assetized, the service provider can add email hosting without waiting for the website development to be completed.

This table lists how order line items (OLIs) and fulfillment order line items (FOLIs) are assetized based on the source of a staged assetize step.

  
| Source | Bundle Position | Result |
| --- | --- | --- |
| OLI | Standalone | An asset and fulfillment asset are created. |
| FOLI | Standalone | A fulfillment asset is created. |
| OLI | Root | The entire bundle and its related FOLIs are converted to assets and fulfillment assets. |
| FOLI | Root | The entire bundle and its related FOLIs are converted to fulfillment assets. |
| OLI or FOLI | Non-root | The step is skipped. |

## Staged Assetization of Ramp Segments

The staged assetization step can assetize ramp segments during fulfillment plan execution instead of only when the plan completes. The result depends on the source type and whether an execution rule limits the selected source segments.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note

- Turn on Time Awareness to assetize an OLI with a staged assetize step. If an execution rule selects only some OLI segments, the assetization fails.
- For a FOLI, you can assetize a subset of segments. Dynamic Revenue Orchestrator reconciles the excluded segments when the fulfillment plan completes.
- Only root-level products are assetized. Other products are skipped.

   
| Source | Bundle Position | Ramp Segments Selected by Execution Rule | Result |
| --- | --- | --- | --- |
| OLI | Root | All | Assets and fulfillment assets are created, with asset state periods for each segment. |
| OLI | Root | Some | The step fails because assetization of order line items requires all ramp segments. |
| FOLI | Root | All | Fulfillment assets are created for all segments. |
| FOLI | Root | Some | Fulfillment assets are created for the qualifying segments. Dynamic Revenue Orchestrator links excluded segments to the existing fulfillment asset and reconciles them when the plan completes. |