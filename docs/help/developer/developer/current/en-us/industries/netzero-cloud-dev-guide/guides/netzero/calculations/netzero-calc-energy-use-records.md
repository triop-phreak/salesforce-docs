---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ce7eeafaedea2f9102bfbb017d81d7c4cc31e2fa6588755e27cd44b7699773e1
title: Energy Use Records
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/calculations/netzero-calc-energy-use-records.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-calc-energy-use-records.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 696c997491360d81eb2b0eaf76f1e62e6e81de8c3575716a50d1da3fdbb50ed4
products:
  - Net Zero
---



# Energy Use Records

You can calculate emissions based on the emissions factors from the energy use records for each reporting period or reporting unit, such as a commercial building’s monthly consumption or a single flight.

|Permission Set Needed| |
|---------------------|--|
|To enter and modify data:|Net Zero Cloud Manager<br/>OR<br/>Net Zero Cloud Admin|


Energy use records are used to:

-   Enter energy consumption values.
-   Calculate scope 1, scope 2, and scope 3 emissions and other energy use metrics based on user-entered energy consumption. Assign custom scopes for the calculated emissions in Stationary Asset Energy Use using the scope allocation entity or the picklist in Vehicle Asset Energy Use entity.
-   Determine the calculations performed within the energy use record based on the record type. For example, fleet vehicles and private jets use the same energy use object but based on the record type mapping the calculations are different.
-   Roll up to carbon footprint records.
-   Reference emissions factors objects, including:

    -   Electricity Emissions Factor Set
    -   Other Emissions Factor Set and Other Emissions Factor Set Item
    -   Procurement Emissions Factor Set, Procurement Emissions Factor Set Item, Scope 3 Emissions Factor Set, Air Travel Emissions Factor, Ground Travel Emissions Factor, Hotel Stay Emissions Factor, Freight Hauling Emissions Factor, and Rental Car Emissions Factor
-   Reference stationary asset environmental source records for asset information, such as the recorded business region or whether the asset is company-owned. For all record types, Owned Asset is a formula field (read-only) that is set by the status of the Company-Owned Asset field on the associated organization asset record.
-   Manually enter Supplemental Scope 1 Emissions, Supplemental Scope 2 Market-Based Emissions, Supplemental Scope 2 Location-Based Emissions, and Supplemental Scope 3 Emissions (tCO2e) on all energy use record types.

-   **[Air Travel Energy Use](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-calc-eur-air-travel.md)**  


    The Air Travel Energy Use object represents the energy consumption related to air travel.

-   **[Freight Hauling Energy Use](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-calc-eur-freight-hauling.md)**  


    The Freight Hauling Energy Use object represents the energy consumption related to freight hauling.

-   **[Ground Travel Energy Use](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-calc-eur-ground-travel.md)**  


    The Ground Travel Energy Use object represents the energy consumption related to ground travel.

-   **[Hotel Stay Energy Use](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-calc-eur-hotel-stay.md)**  


    The Hotel Stay Energy Use object represents the energy consumption related to hotel stay.

-   **[Rental Car Energy Use](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-calc-eur-rental-car.md)**  


    The Rental Car Energy Use object represents the energy consumption related to rental cars.

-   **[Stationary Asset Energy Use](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-calc-eur-commercial-building.md)**  


    The Stationary Asset Energy Use object represents the energy consumption related to stationary assets across multiple fuel types.

-   **[Vehicle Asset Energy Use](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-calc-eur-fleet-vehicle.md)**  


    The Vehicle Asset Energy Use object represents the fuel consumption related to vehicles. The selected emissions factors on the energy use record control the calculation for scope 1 or scope 3 emissions for vehicles depending on whether the asset is company owned.

-   **[Scope 3 Procurement Summary](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-calc-procurement-dataset.md)**  


    The Scope 3 Procurement Summary object represents the amount that the organization spends for one procurement category. Scope 3 procurement summary quantifies the effect on atmospheric warming, represented in tonnes of carbon dioxide equivalent (tCO₂e) by using a matched emissions factor from an associated Procurement Emissions Factor Item record.


