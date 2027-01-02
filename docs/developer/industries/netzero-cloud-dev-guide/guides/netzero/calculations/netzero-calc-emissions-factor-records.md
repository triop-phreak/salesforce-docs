---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0230c5f37d6defeccaf97ded83036e79648b52cb7bd17d58f73d5199ff08f2e6
title: Emissions Factor Records
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/calculations/netzero-calc-emissions-factor-records.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-calc-emissions-factor-records.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 496713ab1f044b121c948df4a99123dd98246d97259a75033862bf582565eee0
products:
  - Net Zero
---



# Emissions Factor Records

You can complete the emissions calculations by using the energy use records and applying the relevant emissions factors. The supplied values, such as refrigerant leakage rate, are industry standard averages that Salesforce uses in its own calculations, but you can also use your own.

|Permission Set Needed| |
|---------------------|--|
|To enter and modify data:|Net Zero Cloud Manager<br/>OR<br/>Net Zero Cloud Admin|


-   **[Air Travel Emission Factor](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-calc-air-travel-emission-factor.md)**  


    The Air Travel Emission Factor object represents the emissions factors for scope 3 commercial air travel.

-   **[Electricity Emissions Factor Set](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-calc-electricity-emission-factors.md)**  


    The Electricity Emissions Factor Set object represents the factors that are used to convert electricity usage into CO₂e, CO₂, CH₄, and N₂O values. This record holds data on the breakdown of sources of electricity by fuel type (grid mixes).

-   **[Other Emissions Factor Set](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-calc-other-emission-factors.md)**  


    The Other Emissions Factor Set object represents a collection of emissions and conversion factors for various data types and sources that are neither the electricity grid nor scope 3 data types.

-   **[Rental Car Emission Factor](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-calc-rental-car-emission-factor.md)**  


    The Rental Car Emission Factor object represents the emissions factors for scope 3 rental car usage.

-   **[Waste Disposal Emissions Factor Set Item](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-calc-waste-disp-emssn-fact-set-item.md)**  


    The Waste Disposal Emissions Factor Set Item object represents the individual emissions factors for scope 3 waste handling based on the waste type and disposal type.

-   **[Other Lifecycle Emission Factor Set Item](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-calc-other-lifecycle-emission-factor-set-item.md)**  


    The Other Lifecycle Emission Factor Set Item object represents the individual emissions factor for a fuel used to calculate emissions that occur throughout its lifecycle, from extraction to end-of-life.


