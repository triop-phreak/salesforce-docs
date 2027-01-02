---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b3b9d5a73c925a4ce335cbf3eb85ab220c16d5ae18174c97b10f6d8b976b69bf
title: Air Travel Emission Factor
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/calculations/netzero-calc-air-travel-emission-factor.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-calc-air-travel-emission-factor.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9cc6457d53adeff03c638395e4ecf2ea016c9d5c73f4161819afa1904ca4a4a7
products:
  - Net Zero
---

# Air Travel Emission Factor

The Air Travel Emission Factor object represents the emissions factors for scope 3 commercial air travel.

For information about converting the values from one unit of measure to another compatible unit of measure, see [Conversion Factors](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-calc-conversion-factors.md).

**note:** If both miles and kms values are entered, the values in miles are given preference for calculations.

Here are the calculated fields:

-   **CH4/Passenger-km for Long-Haul (kg CO2e) (Ch4PsgrKmLongHaulInKgCo2e)**

    **Input Fields**

    -   CH4/Passenger-mile for Long-Haul (kg CO2e) (Ch4PsgrMileLongHaulInKgCo2e)

    **Calculations**

    If (CH4/Passenger-km Long-Haul (kg CO2e) is null) then

    CH4/Passenger-km Long-Haul (kg CO2e) = CH4/Passenger-mile Long-Haul (kg CO2e) / Conversion factor

-   **CH4/Passenger-km for Medium-Haul (kg CO2e) (Ch4PsgrKmMediumHaulInKgCo2e)**

    **Input Fields**

    -   CH4/Passenger-mile for Medium-Haul (kg CO2e) (Ch4PsgrMileMediumHaulInKgCo2e)

    **Calculations**

    If (CH4/Passenger-km medium-Haul (kg CO2e) is null) then

    CH4/Passenger-km medium-Haul (kg CO2e) = CH4/Passenger-mile medium-Haul (kg CO2e) / Conversion factor

-   **CH4/Passenger-km for Short-Haul (kg CO2e) (Ch4PsgrKmShortHaulInKgCo2e)**

    **Input Fields**

    -   CH4/Passenger-mile for Short-Haul (kg CO2e) (Ch4PsgrMileShortHaulInKgCo2e)

    **Calculations**

    If (CH4/Passenger-km Short-Haul (kg CO2e) is null) then

    CH4/Passenger-km Short-Haul (kg CO2e) = CH4/Passenger-mile Short-Haul (kg CO2e) / Conversion factor

-   **CH4/Passenger-mile for Long-Haul (kg CO2e) (Ch4PsgrMileLongHaulInKgCo2e)**

    **Input Fields**

    -   CH4/Passenger-km for Long-Haul (kg CO2e) (Ch4PsgrKmLongHaulInKgCo2e)

    **Calculations**

    If (CH4/Passenger-mile for Long-Haul (kg CO2e) is null) then

    CH4/Passenger-mile for Long-Haul (kg CO2e) = CH4/Passenger-km for Long-Haul (kg CO2e) × Conversion factor

-   **CH4/Passenger-mile for Medium-Haul (kg CO2e) (Ch4PsgrMileMediumHaulInKgCo2e)**

    **Input Fields**

    -   CH4/Passenger-km for Medium-Haul (kg CO2e) (Ch4PsgrKmMediumHaulInKgCo2e)

    **Calculations**

    If (CH4/Passenger-mile for Medium-Haul (kg CO2e) is null) then

    CH4/Passenger-mile for Medium-Haul (kg CO2e) = CH4/Passenger-km for Medium-Haul (kg CO2e) × Conversion factor

-   **CH4/Passenger-mile for Short-Haul (kg CO2e) (Ch4PsgrMileShortHaulInKgCo2e)**

    **Input Fields**

    -   CH4/Passenger-km for Short-Haul (kg CO2e) (Ch4PsgrKmShortHaulInKgCo2e)

    **Calculations**

    If (CH4/Passenger-mile for Short-Haul (kg CO2e) is null) then

    CH4/Passenger-mile for Short-Haul (kg CO2e) = CH4/Passenger-km for Short-Haul (kg CO2e) × Conversion factor

-   **N2O/Passenger-km for Long-Haul (kg CO2e) (N2oPsgrKmLongHaulInKgCo2e)**

    **Input Fields**

    -   N2O/Passenger-mile for Long-Haul (kg CO2e) (N2oPsgrMileLongHaulInKgCo2e)

    **Calculations**

    If (N2O/Passenger-km Long-Haul (kg CO2e) is null) then

    N2O/Passenger-km Long-Haul (kg CO2e) = N2O/Passenger-mile Long-Haul (kg CO2e) / Conversion factor

-   **N2O/Passenger-km for Medium-Haul (kg CO2e) (N2oPsgrKmMediumHaulInKgCo2e)**

    **Input Fields**

    -   N2O/Passenger-mile for Medium-Haul (kg CO2e) (N2oPsgrMileMediumHaulInKgCo2e)

    **Calculations**

    If (N2O/Passenger-km Medium-Haul (kg CO2e) is null) then

    N2O/Passenger-km Medium-Haul (kg CO2e) = N2O/Passenger-mile Medium-Haul (kg CO2e)/ Conversion factor

-   **N2O/Passenger-km for Short-Haul (kg CO2e) (N2oPsgrKmShortHaulInKgCo2e)**

    **Input Fields**

    -   N2O/Passenger-mile for Short-Haul (kg CO2e) (N2oPsgrMileShortHaulInKgCo2e)

    **Calculations**

    If (N2O/Passenger-km Short-Haul (kg CO2e) is null) then

    N2O/Passenger-km Short-Haul (kg CO2e) = N2O/Passenger-mile Short-Haul (kg CO2e)/ Conversion factor

-   **N2O/Passenger-mile for Long-Haul (kg CO2e) (N2oPsgrMileLongHaulInKgCo2e)**

    **Input Fields**

    -   N2O/Passenger-km for Long-Haul (kg CO2e) (N2oPsgrKmLongHaulInKgCo2e)

    **Calculations**

    If (N2O/Passenger-mile Long-Haul (kg CO2e) is null) then

    N2O/Passenger-mile Long-Haul (kg CO2e) = N2O/Passenger-km Long-Haul (kg CO2e) × Conversion factor

-   **N2O/Passenger-mile for Medium-Haul (kg CO2e) (N2oPsgrMileMediumHaulInKgCo2e)**

    **Input Fields**

    -   N2O/Passenger-km for Medium-Haul (kg CO2e) (N2oPsgrKmMediumHaulInKgCo2e)

    **Calculations**

    If (N2O/Passenger-mile Medium-Haul (kg CO2e) is null) then

    N2O/Passenger-mile Medium-Haul (kg CO2e) = N2O/Passenger-km Medium-Haul (kg CO2e) × Conversion factor

-   **N2O/Passenger-mile for Short-Haul (kg CO2e) (N2oPsgrMileShortHaulInKgCo2e)**

    **Input Fields**

    -   N2O/Passenger-km for Short-Haul (kg CO2e) (N2oPsgrKmShortHaulInKgCo2e)

    **Calculations**

    If (N2O/Passenger-mile Short-Haul (kg CO2e) is null) then

    N2O/Passenger-mile Short-Haul (kg CO2e) = N2O/Passenger-km Short-Haul (kg CO2e) × Conversion factor

-   **CO2/Passenger-km for Long-Haul (kg) (Co2PsgrKmLongHaulInKg)**

    **Input Fields**

    -   CO2/Passenger-mile for Long-Haul (kg) (Co2PsgrMileLongHaulInKg)

    **Calculations**

    If (CO2/Passenger-km Long-Haul (kg) is null) then

    CO2/Passenger-km Long-Haul (kg) = CO2/Passenger-mile Long-Haul (kg) /1.60934

-   **CO2/Passenger-km for Medium-Haul (kg) (Co2PsgrKmMediumHaulInKg)**

    **Input Fields**

    -   CO2/Passenger-mile for Medium-Haul (kg) (Co2PsgrMileMediumHaulInKg)

    **Calculations**

    If (CO2/Passenger-km Medium-Haul (kg) is null) then

    CO2/Passenger-km Medium-Haul (kg) = CO2/Passenger-mile Medium-Haul (kg) / Conversion factor

-   **CO2/Passenger-km for Short-Haul (kg) (Co2PsgrKmShortHaulInKg)**

    **Input Fields**

    -   CO2/Passenger-mile for Short-Haul (kg) (Co2PsgrMileShortHaulInKg)

    **Calculations**

    If (CO2/Passenger-km Short-Haul (kg) is null) then

    CO2/Passenger-km Short-Haul (kg) = CO2/Passenger-mile Short-Haul (kg) / Conversion factor

-   **CO2/Passenger-mile for Long-Haul (kg) (Co2PsgrMileLongHaulInKg)**

    **Input Fields**

    -   CO2/Passenger-km for Long-Haul (kg) (Co2PsgrKmLongHaulInKg)

    **Calculations**

    If (CO2/Passenger-mile Long-Haul (kg) is null) then

    CO2/Passenger-mile Long-Haul (kg) = CO2/Passenger-km Long-Haul (kg) × Conversion factor

-   **CO2/Passenger-mile for Medium-Haul (kg) (Co2PsgrMileMediumHaulInKg)**

    **Input Fields**

    -   CO2/Passenger-km for Medium-Haul (kg) (Co2PsgrKmMediumHaulInKg)

    **Calculations**

    If (CO2/Passenger-km Medium-Haul (kg) is null) then

    CO2/Passenger-km Medium-Haul (kg) = CO2/Passenger-mile Medium-Haul (kg) × Conversion factor

-   **CO2/Passenger-mile for Short-Haul (kg) (Co2PsgrMileShortHaulInKg)**

    **Input Fields**

    -   CO2/Passenger-km for Short-Haul (kg) (Co2PsgrKmShortHaulInKg)

    **Calculations**

    If (CO2/Passenger-km Short-Haul (kg) is null) then

    CO2/Passenger-km Short-Haul (kg) = CO2/Passenger-mile Short-Haul (kg) × Conversion factor


