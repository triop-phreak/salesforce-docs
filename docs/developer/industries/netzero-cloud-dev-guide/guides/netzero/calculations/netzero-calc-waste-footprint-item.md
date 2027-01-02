---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d7aa487d2827248c637762b832035a85c101333497a44c3eaee2173ce9376748
title: Waste Footprint Item
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/calculations/netzero-calc-waste-footprint-item.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-calc-waste-footprint-item.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 340f28c3d454125485f108b4a1dcc9ab81110047fcf6b29aab390ed9773eac40
products:
  - Net Zero
---

# Waste Footprint Item

The Waste Footprint Item object represents the volume by waste type and disposal type of aggregated waste generated either as part of operations or at the end of life of a product.

Here are the calculated fields:

-   **Disposed Waste Quantity in Tonnes (WasteFootprintItem.DisposedWasteQuantityinTonnes)**

    **Input Fields**

    -   Disposed Waste Quantity in Tonnes (GeneratedWaste.DisposedWasteQuantityinTonnes)

    -   Waste Type (GeneratedWaste.WasteType)

    -   Disposal Type (GeneratedWaste.DisposalType)

    **Calculations**

    WasteFootprintItem.Disposed Waste Quantity in Tonnes = Sum of all associated GeneratedWaste.Disposed Waste Quantity in Tonnes grouped by GeneratedWaste.Waste Type and GeneratedWaste.Disposal Type.


-   **Disposed Waste Quantity Percentage (WasteFootprintItem.DisposedWasteQuantityPct)**

    **Input Fields**

    -   Disposed Waste Quantity in Tonnes (GeneratedWaste.DisposedWasteQuantityinTonnes)

    -   Waste Type (GeneratedWaste.WasteType)

    -   Disposal Type (GeneratedWaste.DisposalType)

    **Calculations**

    Var A = Sum of all (GeneratedWaste.Disposed Waste Quantity in Tonnes) associated with Waste Footprint.

    For each unique GeneratedWaste.Waste Type and GeneratedWaste.Disposal Type, create WasteFootprintItem.Disposed Waste Quantity Percentage = [(Var A - WasteFootprintItem.Disposed Waste Quantity in Tonnes)/Var A] × 100.


