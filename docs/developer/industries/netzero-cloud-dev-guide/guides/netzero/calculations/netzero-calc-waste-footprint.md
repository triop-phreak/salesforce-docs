---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e88d6a26b8110f3b60db8da8ac719448c899417cb46379119ce9d3bbc588d4d6
title: Waste Footprint
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/calculations/netzero-calc-waste-footprint.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-calc-waste-footprint.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b86c0cf57860891c08c7a25745abff143591688c4a0c244da388146c5ae365c3
products:
  - Net Zero
---

# Waste Footprint

The Waste Footprint object represents the volume of aggregated waste and carbon emissions from waste generated either as part of operations or at the end of life of a product.

Here are the calculated fields:

-   **Generated Waste Detail Record Count (GeneratedWasteDetailRecordCnt)**

    **Input Fields**

    Generated Waste records

    **Calculations**

    Generated Waste Detail Record Count = Count (Associated Generated Waste records)


-   **Total Waste Quantity in Tonnes (WasteFootprint.TotalWasteQuantityinTonnes)**

    **Input Fields**

    Disposed Waste Quantity in Tonnes (WasteFootprintItem.DisposedWasteQuantityinTonnes)

    **Calculations**

    WasteFootprint.Total Waste Quantity in Tonnes = Sum of all associated (WasteFootprintItem.Disposed Waste Quantity in Tonnes).


-   **Scope 3 Upstream Emissions from Waste Generated in Operations (tCO2e) (WasteFootprint.Scp3UpstrmWstGenInOper)**

    **Input Fields**

    -   Scope 3 Upstream Emissions from Waste Generated in Operations (tCO2e) (GeneratedWaste.Scp3UpstrmWstGenInOper)

    -   Supplemental Scope 3 Upstream Emissions from Waste Generated in Operations (tCO2e) (SuplScp3UpstrmWstGenInOper)

    **Calculations**

    WasteFootprint.Scope 3 Upstream Emissions from Waste Generated in Operations (tCO2e) = Sum of all associated (GeneratedWaste.Scope 3 Upstream Emissions from Waste Generated in Operations (tCO2e)) + WasteFootprint.Supplemental Scope 3 Upstream Emissions from Waste Generated in Operations (tCO2e).


-   **Scope 3 Downstream Emissions from End-of-Life Treatment of Sold Products (tCO2e) (WasteFootprint.Scp3DnstrmEndLifeSoldPrdct)**

    **Input Fields**

    -   Scope 3 Downstream Emissions from End-of-Life Treatment of Sold Products (tCO2e) (GeneratedWaste.Scp3DnstrmEndLifeSoldPrdct)

    -   Supplemental Scope 3 Downstream Emissions from End-of-Life Treatment of Sold Products (tCO2e) (WasteFootprint.SuplScp3DnstrmEndLifeSoldPrdct)

    **Calculations**

    WasteFootprint.Scope 3 Downstream Emissions from End-of-Life Treatment of Sold Products (tCO2e) = Sum of all associated (GeneratedWaste.Scope 3 Downstream Emissions from End-of-Life Treatment of Sold Products (tCO2e)) + WasteFootprint.Supplemental Scope 3 Downstream Emissions from End-of-Life Treatment of Sold Products (tCO2e).


-   **Scope 1 Emissions (tCO2e) (WasteFootprint.Scope1EmissionsInTco2e)**

    **Input Fields**

    -   Scope 1 Emissions (tCO2e) (GeneratedWaste.Scope1EmissionsInTco2e)

    -   Supplemental Scope 1 Emissions (tCO2e) (WasteFootprint.SuplScope1EmissionsInTco2e)

    **Calculations**

    WasteFootprint.Scope 1 Emissions (tCO2e) = Sum of all associated (GeneratedWaste.Scope 1 Emissions (tCO2e)) + WasteFootprint.Supplemental Scope 1 Emissions (tCO2e).


-   **[Waste Footprint Item](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-calc-waste-footprint-item.md)**  


    The Waste Footprint Item object represents the volume by waste type and disposal type of aggregated waste generated either as part of operations or at the end of life of a product.


