---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 34b59c0badaf3c4ee33e826f6c7dbf1c4ba75699e465fff6cc049e23d98b8c03
title: Hotel Stay Energy Use
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/calculations/netzero-calc-eur-hotel-stay.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-calc-eur-hotel-stay.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7791f3189f7c1e2b83e0c79802188ba67d2c14489ef12e61e6fdb3b64cc2eade
products:
  - Net Zero
---



# Hotel Stay Energy Use

The Hotel Stay Energy Use object represents the energy consumption related to hotel stay.

|Permission Set Needed| |
|---------------------|--|
|To enter and modify data:|Net Zero Cloud Manager<br/>OR<br/>Net Zero Cloud Admin|


For information about converting the values from one unit of measure to another compatible unit of measure, see [Conversion Factors](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-calc-conversion-factors.md).

Here are the calculated fields:

-   **Emissions Factor/Room per Night (kg CO2e) (EmissionFctrKgCo2eRoomPerNight)**

    **Input Fields**

    Hotel Stay Emissions Factor (HotelStayEmssnFctr)

    **Calculations**

    Emissions Factor/Room per Night (kg CO2e) = HotelStayEmssnFctr.Hotel Stay Emissions (kg CO2e/Night)


-   **Scope 3 Emissions (tCO2e) (Scope3EmissionsInTco2e)**

    **Input Fields**

    -   Emissions Factor/Room per Night (kg CO2e) (EmissionFctrKgCo2eRoomPerNight)

    -   Number of Nights (StayNightsCount)

    -   Number of Rooms (RoomCount)

    -   Supplemental Scope 3 Emissions (SuplScope3Emissions)

    **Calculations**

    Scope 3 Emissions (tCO2e) = (Emissions Factor/Room per Night (kg CO2e) × Number of Nights × Number of Rooms )/1000 + Supplemental Scope 3 Emissions

    **Default Value**

    Scope 3 Emissions (tCO2e) = Supplemental Scope 3 Emissions


