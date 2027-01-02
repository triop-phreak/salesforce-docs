---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 61d6713575373394c72a944c05e5f11e6175db048f030e94c5a32644f4d94f8a
title: Air Travel Energy Use
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/calculations/netzero-calc-eur-air-travel.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-calc-eur-air-travel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0a4b05930066762e5b3e0eaa663dae806354b6b8f581a54adb13c5349760e74a
products:
  - Net Zero
---



# Air Travel Energy Use

The Air Travel Energy Use object represents the energy consumption related to air travel.

|Permission Set Needed| |
|---------------------|--|
|To enter and modify data:|Net Zero Cloud Manager<br/>OR<br/>Net Zero Cloud Admin|


For information about converting the values from one unit of measure to another compatible unit of measure, see [Conversion Factors](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-calc-conversion-factors.md).

Here are the calculated fields:

-   **Haul Length (HaulLength)**

    **Input Fields**

    -   Air Travel Emissions Factor (AirTravelEmssnFctr)

    -   Segment Distance (SegmentDistance)

    -   Segment Distance Unit (SegmentDistanceUnit)

    **Calculations**

    If Segment Distance Unit = AirTravelEmssnFctr.Distance Unit then

    if abs(Segment Distance) \< AirTravelEmssnFctr.Short-Haul Maximum Distance, then Haul Length = "Short".

    else, if abs(Segment Distance) \< AirTravelEmssnFctr.Medium-Haul Maximum Distance, then Haul Length = “Medium”.

    else, if abs(Segment Distance) \> AirTravelEmssnFctr.Long-Haul Minimum Distance, then Haul Length = “Long”.


-   **Segment Distance (Miles) (SegmentDistanceInMiles)**

    **Input Fields**

    -   Segment Distance (SegmentDistance)

    -   Segment Distance Unit (SegmentDistanceUnit)

    **Calculations**

    If Segment Distance Unit = “Miles”, then Segment Distance (Miles) = Segment Distance.

    If Segment Distance Unit = “Kilometers”, then Segment Distance (Miles) = Segment Distance/1.60934.


-   **CH4/Passenger-km (kg CO2e) (Ch4PassengerKmInKgCo2e)**

    **Input Fields**

    -   Haul Length (HaulLength)

    -   Air Travel Emissions Factor (AirTravelEmssnFctr)

    **Calculations**

    If Haul Length = “Long”, then CH4/Passenger-km (kg CO2e) = AirTravelEmssnFctr.CH4/Passenger-km for Long-Haul (kg CO2e).

    If Haul Length = “Medium”, then CH4/Passenger-km (kg CO2e) = AirTravelEmssnFctr.CH4/Passenger-km for Medium-Haul (kg CO2e).

    If Haul Length = “Short”, then CH4/Passenger-km (kg CO2e) = AirTravelEmssnFctr.CH4/Passenger-km for Short-Haul (kg CO2e).


-   **CH4/Passenger-mile (kg CO2e) (Ch4PassengerMileInKgCo2e)**

    **Input Fields**

    -   Haul Length (HaulLength)

    -   Air Travel Emissions Factor (AirTravelEmssnFctr)

    **Calculations**

    If Haul Length = “Long”, then CH4/Passenger-mile (kg CO2e) = AirTravelEmssnFctr.CH4/Passenger-mile for Long-Haul (kg CO2e).

    If Haul Length = “Medium”, then CH4/Passenger-mile (kg CO2e) = AirTravelEmssnFctr.CH4/Passenger-mile for Medium-Haul (kg CO2e).

    If Haul Length = “Short”, then CH4/Passenger-mile (kg CO2e) = AirTravelEmssnFctr.CH4/Passenger-mile for Short-Haul (kg CO2e).


-   **CO2/Passenger-km (kg) (Co2PassengerKmInKg)**

    **Input Fields**

    -   Haul Length (HaulLength)

    -   Air Travel Emissions Factor (AirTravelEmssnFctr)

    **Calculations**

    If Haul Length = “Long”, then CO2/Passenger-km (kg) = AirTravelEmssnFctr.CO2/Passenger-km for Long-Haul (kg).

    If Haul Length = “Medium”, then CO2/Passenger-km (kg) = AirTravelEmssnFctr.CO2/Passenger-km for Medium-Haul (kg).

    If Haul Length = “Short”, then CO2/Passenger-km (kg) = AirTravelEmssnFctr.CO2/Passenger-km for Short-Haul (kg).


-   **CO2/Passenger-mile (kg) (Co2PassengerMileInKg)**

    **Input Fields**

    -   Haul Length (HaulLength)

    -   Air Travel Emissions Factor (AirTravelEmssnFctr)

    **Calculations**

    If Haul Length = “Long”, then CO2/Passenger-mile (kg) = AirTravelEmssnFctr.CO2/Passenger-mile for Long-Haul (kg).

    If Haul Length = “Medium”, then CO2/Passenger-mile (kg) = AirTravelEmssnFctr.CO2/Passenger-mile for Medium-Haul (kg).

    If Haul Length = “Short”, then CO2/Passenger-mile (kg) = AirTravelEmssnFctr.CO2/Passenger-mile for Short-Haul (kg).


-   **N2O/Passenger-km (kg CO2e) (N2oPassengerKmInKgCo2e)**

    **Input Fields**

    -   Haul Length (HaulLength)

    -   Air Travel Emissions Factor (AirTravelEmssnFctr)

    **Calculations**

    If Haul Length = “Long”, then N2O/Passenger-km (kg CO2e) = AirTravelEmssnFctr.N2O/Passenger-km for Long-Haul (kg CO2e).

    If Haul Length = “Medium”, then N2O/Passenger-km (kg CO2e) = AirTravelEmssnFctr.N2O/Passenger-km for Medium-Haul (kg CO2e).

    If Haul Length = “Short”, then N2O/Passenger-km (kg CO2e) = AirTravelEmssnFctr.N2O/Passenger-km for Short-Haul (kg CO2e).


-   **N2O/Passenger-mile (kg CO2e) (N2oPassengerMileInKgCo2e)**

    **Input Fields**

    -   Haul Length (HaulLength)

    -   Air Travel Emissions Factor (AirTravelEmssnFctr)

    **Calculations**

    If Haul Length = “Long”, then N2O/Passenger-mile (kg CO2e) = AirTravelEmssnFctr.N2O/Passenger-mile for Long-Haul (kg CO2e).

    If Haul Length = “Medium”, then N2O/Passenger-mile (kg CO2e) = AirTravelEmssnFctr.N2O/Passenger-mile for Medium-Haul (kg CO2e).

    If Haul Length = “Short”, then N2O/Passenger-mile (kg CO2e) = AirTravelEmssnFctr.N2O/Passenger-mile for Short-Haul (kg CO2e).


-   **Scope 3 Emissions (tCO2e) (Scope3EmissionsInTco2e)**

    **Input Fields**

    -   CH4/Passenger-mile (kg CO2e) (Ch4PassengerMileInKgCo2e)

    -   CO2/Passenger-mile (kg) (Co2PassengerMileInKg)

    -   N2O/Passenger-mile (kg CO2e) (N2oPassengerMileInKgCo2e)

    -   Segment Distance (Miles) (SegmentDistanceInMiles)

    -   Supplemental Scope 3 Emissions (SuplScope3Emissions)

    **Calculations**

    If Vendor-Provided Emissions (tCO2e)! = 0, then Scope 3 Emissions (tCO2e) = Vendor-Provided Emissions (tCO2e) + SuplScope3Emissions

    If Vendor-Provided Emissions (tCO2e) = 0, then Scope 3 Emissions (tCO2e) = [(CO2/Passenger-mile (kg) + N2oPassengerMileInKgCo2e + CH4/Passenger-mile (kg CO2e)) × Segment Distance (Miles)/1000] + Supplemental Scope 3 Emissions


