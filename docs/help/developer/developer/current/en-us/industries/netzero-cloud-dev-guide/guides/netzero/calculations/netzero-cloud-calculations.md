---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b222cb48a5f86536ba6f403f079c09ce9db7bd7f44cd5fa356b400ddc477bc52
title: Net Zero Cloud Calculations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/calculations/netzero-cloud-calculations.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-cloud-calculations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 71e7a97984067002c53b23e57e509d5d57f2343fd8d8d3f36da85640c80f22db
products:
  - Net Zero
---

# Net Zero Cloud Calculations

Net Zero Cloud performs background calculations to summarize your carbon footprint and other calculated values. If you know these calculations, you can double-check the values used in the calculations to determine whether any values require modifications based on your organization’s methods or situation. The calculations in Net Zero Cloud are designed to be 99.99% accurate. If you notice deviations exceeding 0.01%, contact Salesforce Customer Support.

Your carbon footprint is calculated based on the latest greenhouse gas protocol (GHG) guidance.

-   **[Energy Use Records](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-calc-energy-use-records.md)**  


    You can calculate emissions based on the emissions factors from the energy use records for each reporting period or reporting unit, such as a commercial building’s monthly consumption or a single flight.

-   **[Emissions Factor Records](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-calc-emissions-factor-records.md)**  


    You can complete the emissions calculations by using the energy use records and applying the relevant emissions factors. The supplied values, such as refrigerant leakage rate, are industry standard averages that Salesforce uses in its own calculations, but you can also use your own.

-   **[Carbon Footprint](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-calc-carbon-footprint.md)**  


    To calculate the carbon footprint of an organization, Net Zero Cloud employs energy usage records for an asset or a business activity, usually for the calendar or fiscal year. If you’re missing data for a reporting period, you can fill the gaps manually or use estimates provided by the app.

-   **[Waste Management](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-calc-waste-records.md)**  


    You can calculate upstream emissions from waste generated in operations for a reporting company, either by company-owned/controlled operations or by third-party treatment and disposal of waste. You can also calculate downstream emissions from waste generated during the end-of-life treatment of company's sold products.

-   **[Water Management](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-water-management.md)**  


    You can record the water-related activities, such as withdrawal, consumption, or discharge of water and calculate the water footprints.

-   **[Science Based Targets](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-calc-science-based-targets.md)**  


    You can set quantitative targets that align with science-based criteria to reduce your company's emissions and get closer to a net zero future.

-   **[Emissions Forecasts](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-calc-emissions-forecasts.md)**  


    You can forecast emissions based on your past and present emissions and predict how your business will grow in the future. Generate forecasts for your emissions based on your carbon footprint information and emissions commitment and targets for a defined period. Create formulas to calculate your forecasts per the requirements of your company.

-   **[Sustainability Scorecard](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-calc-sustainability-scorecard.md)**  


    You can calculate the annual sustainability scorecard of third-party organizations whose data is used to calculate scope 3 emissions.

-   **[Building Size Category](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-calc-building-size-category.md)**  


    The Building Size Category object represents the building size filter criteria for the building energy intensity records. The building size filter criteria are stored as a range of floor area sizes from a minimum size to a maximum size, in units of sqft or m². The records can have overlapping minimum-maximum ranges.

-   **[Building Energy Intensity](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-calc-building-energy-intensity.md)**  


    The Building Energy Intensity (BEI) object represents the average energy intensity by fuel type across a set of buildings. You can derive this data from published sources or by using energy use records as the data source and then setting up a window of time with some characteristics of the building size and type.

-   **[Data Gap Filling](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-calc-data-gap-filling.md)**  


    You can locate the sources of gaps in carbon footprint record data and resolve them.

-   **[Allocate Carbon Credits](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-allocate-carbon-credits.md)**  


    Allocate carbon credits to offset the unavoidable emissions.

-   **[Allocate Energy Attribute Certificates](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-allocate-energy-attribute-certificates.md)**  


    Reduce your scope 2 emissions using renewable energy sources by managing energy attribute certificates in Net Zero Cloud. An energy attribute certificate, or popularly known as renewable energy credit, is a tradeable certificate that represents the generation of 1megawatt-hour (MWh) of electricity from a renewable energy source.

-   **[Materiality Assessment](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-materiality-assessment.md)**  


    When you conduct a materiality assessment for your organization, you identify the relative capacity of various environmental, social, and corporate (ESG) topics as areas of risk to your business, and as  opportunities for making an impact on the environment and society at large.

-   **[Annual Emissions Inventory](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-calc-annual-emissions-inventory.md)**  


    The Annual Emissions Inventory object represents information about a company's total carbon emissions for a particular year in metric tonnes of CO2e (tCO2e). These emissions are the sum of all the emissions in scope 1, scope 2, and scope 3 greenhouse gas categories.

-   **[Disclosures Using Managed Packages](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-packaged-reports.md)**  


    Create disclosure reports that your company shares with external shareholders by using the disclosures template for standards implemented on Disclosure and Compliance Hub. You can include the disclosures report in your standard reports.

-   **[Conversion Factors](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-calc-conversion-factors.md)**  


    You can convert the values from one unit of measure to another compatible unit of measure based on the conversion factors.


