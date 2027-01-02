---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4f7e41722f60e7adafe4e3853a8cd1c77f952dc5714e9300914231eb5fb777e2
title: Net Zero Cloud Standard Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/standard-objects/netzero-cloud-std-objects-parent.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-cloud-std-objects-parent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3a5c3a87a56c23e984ea54757cfc163de266b2e6fe0191710fcd62087578a5d5
products:
  - Net Zero
---

# Net Zero Cloud Standard Objects

The Net Zero Cloud data model provides objects and fields to calculate and manage carbon footprints for your organization.

Use the objects to manage emissions factors, energy use, and scope 3 procurement.

-   **[Net Zero Cloud Overview](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-cloud-data-model.md)**  


    Learn about the objects and relationships within the Net Zero Cloud data model.

-   **[AirTravelEmssnFctr](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-airtravelemssnfctr.md)**  


    Represents the emissions factors for scope 3 commercial air travel. This object is available in API version 54.0 and later.

-   **[AirTravelEnrgyUse](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-airtravelenrgyuse.md)**  


    Represents the energy consumption related to air travel. This object is available in API version 54.0 and later.

-   **[AntiCorruptionInitSum](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-anticorruptioninitsum.md)**  


    Represents information about the initiatives taken by an organization to communicate and train the employee on anti-corruption policies and procedures. This object is available in API version 57.0 and later.

-   **[AnnualEmssnInventory](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-annualemssninventory.md)**  


    Represents information about a company's total carbon emissions for a particular year in metric tonnes of CO2e (tCO2e). These emissions are the sum of all the emissions in scope 1, scope 2, and scope 3 greenhouse gas categories. This object is available in API version 54.0 and later.

-   **[AnnualEmssnInventoryExtension](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-annualemssninventoryextension.md)**  


    Represents additional information about a company's total carbon emissions for a particular year in metric tonnes of CO2e (tCO2e). This object is available in API version 65.0 and later.

-   **[AnnualEmssnRdctnTarget](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-annualemssnrdctntarget.md)**  


    Represents information about the emissions reduction target set by a company for a particular year. This object is available in API version 54.0 and later.

-   **[AsmtQstnMaterialityTpc](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-asmtqstnmaterialitytpc.md)**  


    Represents a junction between a materiality topic and an assessment question. This object is available in API version 64.0 and later.

-   **[BiodiversitySummary](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-biodiversitysummary.md)**  


    Represents the biodiversity information that a company discloses as part of ESRS E4 - Biodiversity and ecosystems. This object is available in API version 65.0 and later.

-   **[BldgEnrgyIntensity](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-bldgenrgyintensity.md)**  


    Represents the average energy intensity by fuel type across a set of buildings. You can derive this data from published sources. Alternatively, you can do so by using energy use records as the data source and then setting up a window of time with some characteristics of the building size and type. This object is available in API version 54.0 and later.

-   **[BldgEnrgyIntensityVal](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-bldgenrgyintensityval.md)**  


    Represents the calculated average energy intensity for an individual fuel type across a set of buildings. Each record stores the fuel use intensity as a function of the floor area of the occupied space of that building. This object is available in API version 54.0 and later.

-   **[BldgSizeCategory](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-bldgsizecategory.md)**  


    Represents the building size filter criteria for the building energy intensity records. The building size filter criteria are stored as a range of floor area sizes from a minimum size to a maximum size, in units of sqft or m². The records can have overlapping minimum-maximum ranges. This object is available in API version 54.0 and later.

-   **[CleanEnergyProject](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-cleanenergyproject.md)**  


    Represents information about a project that provides credits a company can purchase to claim clean energy usage. This object is available in API version 59.0 and later.

-   **[ClimateChgEmssnFincSummary](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-climatechgemssnfincsummary.md)**  


    Represents the emissions and financial information that a company discloses as part of ESRS E1 - Climate change. This object is available in API version 65.0 and later.

-   **[ClimateChgRiskOppSummary](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-climatechgriskoppsummary.md)**  


    Represents the climate-related risks and opportunities that a company discloses as part of ESRS E1 - Climate change. This object is available in API version 65.0 and later.

-   **[ContentLink](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-contentlink.md)**  


    Represents a reference object with information about its content source. This object is available in API version 62.0 and later.

-   **[ContentSource](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-contentsource.md)**  


    Represents the data source that's referenced by an object. This object is available in API version 62.0 and later.

-   **[CrbnCreditAlloc](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-crbncreditalloc.md)**  


    Represents information about how the carbon credits are allocated by an organization to offset their emissions. This object is available in API version 56.0 and later.

-   **[CrbnCreditAllocItem](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-crbncreditallocitem.md)**  


    Represents information about carbon credit allocation and emissions related to each emission activity. This object is available in API version 56.0 and later.

-   **[CrbnCreditDistribution](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-crbncreditdistribution.md)**  


    Represents a junction between the sustainability credit and carbon credit allocation objects. To offset emissions for carbon credit allocation items, specify the emissions activity on this junction object. This object is available in API version 56.0 and later.

-   **[CrbnCreditProject](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-crbncreditproject.md)**  


    Represents information about the environmental project that generates carbon credits by removing greenhouse gasses or preventing a certain quantity of greenhouse gasses from being released. This object is available in API version 56.0 and later.

-   **[CrbnEmssnScopeAlloc](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-crbnemssnscopealloc.md)**  


    Represents the allocation of fuel consumption for different scope emissions. For an energy use record, tCO₂e is calculated and the results are classified as either Scope 1, Scope 2, or Scope 3 emission values. Each individual fuel type has its own scope allocation record. To put the tCO2e result in the correct scope, the energy use record points to the scope allocation record. This object is available in API version 54.0 and later.

-   **[CrbnEmssnScopeAllocVal](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-crbnemssnscopeallocval.md)**  


    Represents the scope allocation by fuel type. This object is available in API version 54.0 and later.

-   **[DocClauseSetAsmtQstn](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-docclausesetasmtqstn.md)**  


    Represents a junction between a document clause set and an assessment question. This object is available in API version 64.0 and later.

-   **[Disclosure](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-disclosure.md)**  


    Represents the disclosure details that a company shares, which can be included by a user in their response document. This object is available in API version 57.0 and later.

-   **[DisclosureDefinition](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-disclosuredefinition.md)**  


    Represents information that defines a disclosure type, such as details of the publisher or vendor who created or implemented the report. This object is available in API version 57.0 and later.

-   **[DisclosureDefinitionVersion](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-disclosuredefinitionversion.md)**  


    Represents the version information about the disclosure definition. This object is available in API version 57.0 and later.

-   **[DisclosureType](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-disclosuretype.md)**  


    Represents the types of disclosures that are done by an individual or an organization and the associated metadata. This object is available in API version 57.0 and later.

-   **[DisclsReportingPeriod](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-disclsreportingperiod.md)**  


    Represents a corporate reporting period that is used for stakeholder disclosure reports. This object is available in API version 57.0 and later.

-   **[DivrsEquityInclSum](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-divrsequityinclsum.md)**  


    Represents information that indicates the quantitative view of the organization based on the employee gender, age group, and other fairness indicators. This object is available in API version 57.0 and later.

-   **[EconomicPerformanceSum](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-economicperformancesum.md)**  


    Represents statistics about the direct economic value generated and distributed by an organization or the related income and expenses. This object is available in API version 57.0 and later.

-   **[ElectrLifecyclEmssnFctrSet](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-electrlifecyclemssnfctrset.md)**  


    Represents the emissions factors used to calculate greenhouse gas emissions that occur throughout the lifecycle of electricity. It includes emissions from the production of electricity and losses during the transmission and distribution of each kilowatt hour (kWh) of electricity. This object is available in API version 66.0 and later.

-   **[ElectricityEmssnFctrSet](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-electricityemssnfctrset.md)**  


    Represents the factors that are used to convert electricity usage into CO₂e, CO₂, CH₄, and N₂O values. This record holds data on the breakdown of sources of electricity by fuel type (grid mixes). This object is available in API version 54.0 and later.

-   **[EmissionsActivity](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-emissionsactivity.md)**  


    Represents a company’s emission generating activities and the greenhouse gas categories that are used to aggregate emissions for these activities. This object is available in API version 54.0 and later.

-   **[EmissionsAllocation](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-emissionsallocation.md)**  


    Represents information about the emissions from a child or partner account that are allocated to an account. This object is available in API version 58.0 and later.

-   **[EmissionsForecastFact](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-emissionsforecastfact.md)**  


    Represents information about the time periods, measures, and dimensions used to forecast the emissions of a company. The emissions forecast of the company is generated based on its business measures such as revenue or employee count, and the actual emissions data from previous years. This object is available in API version 54.0 and later.

-   **[EmploymentCompensationSummary](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-employmentcompensationsummary.md)**  


    Represents information about stakeholder engagement to assess the importance of environmental, social, and governance (ESG) issues for them. This object is available in API version 59.0 and later.

-   **[EmpBenefitSummary](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-empbenefitsummary.md)**  


    Represents statistics about benefits provided to employees and the usage of benefits. This object is available in API version 57.0 and later.

-   **[EmployeeDevelopmentSum](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-employeedevelopmentsum.md)**  


    Represents statistics about training and development provided to upskill the employees. This object is available in API version 57.0 and later.

-   **[EmployeeDemographicSum](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-employeedemographicsum.md)**  


    Represents statistics about employees based on their demographic information, such as employee count by age group, by gender, and by region. This object is available in API version 57.0 and later.

-   **[EmssnRdctnCommitment](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-emssnrdctncommitment.md)**  


    Represents information about a company's commitment to reducing its carbon emissions. This commitment is in line with the Paris Agreement’s goal to achieve a low-carbon future. For example, companies sign the Business Ambition for 1.5°C commitment letter and commit to set emission reduction targets to limit temperature rise to 1.5°C above pre-industrial levels. This object is available in API version 54.0 and later.

-   **[EmssnReductionTarget](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-emssnreductiontarget.md)**  


    Represents information about the science-based or non-science-based target set by a company to fulfill its emissions reduction commitment. This target indicates the company’s emissions reduction goal. A company’s emissions reduction goal could be to reduce carbon emissions or increase renewable energy for reaching a target metric tonnes of CO2e (tCO2e) within a specific timeframe. This object is available in API version 54.0 and later.

-   **[EnergyAttrCertCredit](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-energyattrcertcredit.md)**  


    Represents information about the energy attribute certificate credits related to energy attribute certificate purchase. This object is available in API version 59.0 and later.

-   **[EnergyAttrCertPurchase](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-energyattrcertpurchase.md)**  


    Represents information about the purchase of energy attribute certificates from the clean energy project supplier. The information includes terms of engagement and the delivery type of energy attribute certificate. This object is available in API version 59.0 and later.

-   **[EnergyAttrCreditDstr](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-energyattrcreditdstr.md)**  


    Represents a junction between energy attribute credits and stationary asset energy use indicating the quantity of credits distributed for a specific energy use. This object is available in API version 59.0 and later.

-   **[EnvironmentalRisk](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-environmentalrisk.md)**  


    Represents information about the risk that the environmental resources create for an organization. This object is available in API version 56.0 and later.

-   **[EstmtEnergyUseCriteria](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-estmtenergyusecriteria.md)**  


    Represents the criteria to generate estimated energy use records. This object is available in API version 67.0 and later.

-   **[EstmtEnergyUseJobRun](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-estmtenergyusejobrun.md)**  


    Represents an instance of running the criteria applied to generate the estimated energy use records. This object is available in API version 67.0 and later.

-   **[FrgtHaulingEmssnFctr](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-frgthaulingemssnfctr.md)**  


    Represents the emissions factors for scope 3 freight hauling. This object is available in API version 54.0 and later.

-   **[FrgtHaulingEnrgyUse](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-frgthaulingenrgyuse.md)**  


    Represents the energy consumption related to freight hauling. This object is available in API version 54.0 and later.

-   **[FuelType](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-fueltype.md)**  


    Represents information about the additional fuel types defined by a customer.This object is available in API version 57.0 and later.

-   **[FuelTypeSustnUom](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-fueltypesustnuom.md)**  


    Represents a mapping between the additional fuel types and their corresponding unit of measure values defined by a customer. This object is available in API version 57.0 and later.

-   **[GeneratedWaste](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-generatedwaste.md)**  


    Represents the information on the waste generated in operations, the waste generated while treating end-of-life products that were sold, and so on. This object is available in API version 54.0 and later.

-   **[GovtFinancialAsstSum](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-govtfinancialasstsum.md)**  


    Represents information about the financial assistance received from governments. This object is available in API version 57.0 and later.

-   **[GroundTravelEmssnFctr](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-groundtravelemssnfctr.md)**  


    Represents the emissions factors for scope 3 ground travel. This object is available in API version 54.0 and later.

-   **[GroundTravelEnrgyUse](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-groundtravelenrgyuse.md)**  


    Represents the energy consumption related to ground travel. This object is available in API version 54.0 and later.

-   **[InfoLibraryExternalDocument](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-infolibraryexternaldocument.md)**  


    Represents the external document that's used to collaborate on Information Library content. This object is available in API version 62.0 and later.

-   **[HotelStayEmssnFctr](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-hotelstayemssnfctr.md)**  


    Represents the emissions factors for scope 3 hotel stay. This object is available in API version 54.0 and later.

-   **[HotelStayEnrgyUse](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-hotelstayenrgyuse.md)**  


    Represents the energy consumption related to hotel stay. This object is available in API version 54.0 and later.

-   **[ImpactRiskOpportunity](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-impactriskopportunity.md)**  


    Represents an impact, risk, or opportunity that can be evaluated and scored as a part of an organization's double-materiality assessment. Also known as an IRO. This object is available in API version 63.0 and later.

-   **[ImpactRiskOpportunityScore](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-impactriskopportunityscore.md)**  


    Represents the score of an impact, risk, or opportunity for an assessment. This object is available in API version 63.0 and later.

-   **[ImpactRiskOpportunityTopic](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-impactriskopportunitytopic.md)**  


    Represents a junction between an impact risk opportunity and a materiality topic. This object is available in API version 63.0 and later.

-   **[ImpcRiskOppAssessment](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-impcriskoppassessment.md)**  


    Represents an assessment of ESG-related impacts, risks, and opportunities for an organization.  This object is available in API version 63.0 and later.

-   **[ImpcRiskOppAssessmentTopic](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-impcriskoppassessmenttopic.md)**  


    Represents a junction between an impact risk opportunity assessment and a materiality topic. This object is available in API version 63.0 and later.

-   **[InflationRate](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-inflationrate.md)**  


    Represents the inflation rates that are used to adjust currency values from one year to another. This object is available in API version 54.0 and later.

-   **[ManagedCareProgramPrfm](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-managedcareprogramprfm.md)**  


    Represents the rating and enrollee retention rate according to the plan type of an average medicare advantage plan. This object is available in API version 59.0 and later.

-   **[MaterialityAssessment](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-materialityassessment.md)**  


    Represents information about stakeholder engagement to assess the importance of environmental, social, and governance (ESG) issues for them. This object is available in API version 59.0 and later.

-   **[MaterialityMatrixScore](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-materialitymatrixscore.md)**  


    Represents the materiality matrix score used to visualize all the data gathered through materiality assessment intake process. This object is available in API version 59.0 and later.

-   **[MaterialityStakeholder](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-materialitystakeholder.md)**  


    Represents information about a stakeholder who can be internal or external party having interest in a company. A stakeholder can either affect or be affected by the business. This object is available in API version 59.0 and later.

-   **[MaterialityStkhldrCatg](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-materialitystkhldrcatg.md)**  


    Represents a category to organize materiality stakeholders into groups, such as employees, shareholders, suppliers, and customers. This object is available in API version 59.0 and later.

-   **[MaterialityTopic](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-materialitytopic.md)**  


    Represents a possible topic for materiality assessment. This object is available in API version 59.0 and later.

-   **[MaterialityTopicDocClauseSet](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-materialitytopicdocclauseset.md)**  


    Represents a reference object with information about the topic and a document clause set. This object is available in API version 62.0 and later.

-   **[MaterialityTopicQstn](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-materialitytopicqstn.md)**  


    Represents the mapping between the materiality assessment topics and the materiality assessment survey questions. This object is available in API version 59.0 and later.

-   **[MaterialityTopicReference](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-materialitytopicreference.md)**  


    Represents a reference object with information about two related topics. This object is available in API version 62.0 and later.

-   **[MonthlyUsageTrkgDataGap](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-monthlyusagetrkgdatagap.md)**  


    Represents a gap in the tracking of fuel usage data for the month. This object is available in API version 64.0 and later.

-   **[OrgIncidentSummary](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-orgincidentsummary.md)**  


    Represents statistics according to various categories of incidents in an organization, such as non-compliance with laws, corruptions, health and safety, discrimination, marketing and labeling, and customer privacy. This object is available in API version 57.0 and later.

-   **[OrgPaymentPracSummary](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-orgpaymentpracsummary.md)**  


    Represents the payment practice information to external parties that an organization discloses as part of ESRS G1 - Business conduct. This object is available in API version 65.0 and later.

-   **[OthrLifecyclEmssnFctrSet](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-othrlifecyclemssnfctrset.md)**  


    Represents a collection of emissions factors used to calculate emissions that occur throughout the fuel lifecycle, from extraction to end-of-life. These fuels are used in stationary and vehicle assets other than electricity. This object is available in API version 66.0 and later.

-   **[OthrLifecyclEmssnFctrSetItem](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-othrlifecyclemssnfctrsetitem.md)**  


    Represents the individual emissions factor for a fuel used to calculate emissions that occur throughout its lifecycle, from extraction to end-of-life. This fuel is used in stationary and vehicle assets other than electricity. This object is available in API version 66.0 and later.

-   **[OtherEmssnFctrSet](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-otheremssnfctrset.md)**  


    Represents a collection of emissions and conversion factors for various data types and sources that are neither the electricity grid nor scope 3 data types. This object is available in API version 54.0 and later.

-   **[OtherEmssnFctrSetItem](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-otheremssnfctrsetitem.md)**  


    Represents the individual entries for emissions and conversion factors for various data types and sources that are neither the electricity grid nor scope 3 data types. This object is available in API version 54.0 and later.

-   **[PcmtEmssnFctrSet](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-pcmtemssnfctrset.md)**  


    Represents a collection of emission factors that are used to convert spent amounts in procurement data to carbon emissions in tonnes of carbon dioxide equivalent (tCO₂e). This object is available in API version 54.0 and later.

-   **[PcmtEmssnFctrSetItem](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-pcmtemssnfctrsetitem.md)**  


    Represents the individual emissions factors for scope 3 procurement analysis. Here, the environmentally extended input-output (EEIO) model outputs are used as the emission factors in units of tCO₂e per million spent (currency not specified). This object is available in API version 54.0 and later.

-   **[PltnImpactRiskOppSummary](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-pltnimpactriskoppsummary.md)**  


    Represents the pollution impacts, risks, and opportunities that a company discloses as part of ESRS E3 - Water and marine resources. This object is available in API version 65.0 and later.

-   **[ProductEmissionsFactor](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-productemissionsfactor.md)**  


    Represents information about the emissions factors used in quantifying the emissions by a product in the supply-chain. This object is available in API version 56.0 and later.

-   **[ProgramInitiative](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-programinitiative.md)**  


    Represents information about a sustainability initiative in a program. This object is available in API version 59.0 and later.

-   **[ProgramInitiativeEnrl](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-programinitiativeenrl.md)**  


    Represents the enrollment details of a sustainability initiative in a program. This object is available in API version 59.0 and later.

-   **[ReferenceDataLoadLog](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-referencedataloadlog.md)**  


    Represents information about the history of loading reference data for emissions factors. This object is available in API version 60.0 and later.

-   **[RefrigerantEmssnFctr](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-refrigerantemssnfctr.md)**  


    Represents the global warming potential values for individual refrigerants. Global warming potential compares the atmospheric radiative forcing of one molecule of refrigerant to that of carbon dioxide. This object is available in API version 54.0 and later.

-   **[RentalCarEmssnFctr](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-rentalcaremssnfctr.md)**  


    Represents the emissions factors for scope 3 rental car usage. This object is available in API version 54.0 and later.

-   **[RentalCarEnrgyUse](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-rentalcarenrgyuse.md)**  


    Represents the energy consumption related to rental cars. This object is available in API version 54.0 and later.

-   **[Scope3CrbnFtprnt](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-scope3crbnftprnt.md)**  


    Represents the total carbon emissions from scope 3 activities. Carbon footprint quantifies the effect of atmospheric warming, which is represented in metric tonnes of carbon dioxide equivalent (tCO₂e). This object is available in API version 54.0 and later.

-   **[Scope3EmssnSrc](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-scope3emssnsrc.md)**  


    Represents scope 3 activities that are the source of greenhouse gas emissions. This object is available in API version 54.0 and later.

-   **[Scope3PcmtItem](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-scope3pcmtitem.md)**  


    Represents the procurement (corporate spending) entry records. Procurement is considered as the amount that the organization spends on goods and services. This object is available in API version 54.0 and later.

-   **[Scope3PcmtSummary](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-scope3pcmtsummary.md)**  


    Represents the amount that the organization spends for an individual procurement category. Scope 3 procurement summary quantifies the effect on atmospheric warming, represented in tonnes of carbon dioxide equivalent (tCO₂e) by using a matched emission factor from an associated Procurement Emission Factor Item record. This object is available in API version 54.0 and later.

-   **[SearchableReferenceDocument](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-searchablereferencedocument.md)**  


    Represents documents that are referenced to search for answers during documentation authoring, such as ESG disclosures. This object is available in API version 61.0 and later.

-   **[StnryAssetAnnualFact](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-stnryassetannualfact.md)**  


    Represents the information about stationary assets and their types, which is used to quantify the related intensity. This object is available in API version 56.0 and later.

-   **[StnryAssetCrbnFtprnt](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-stnryassetcrbnftprnt.md)**  


    Represents the total carbon emissions and other environmental attributes from stationary assets. Carbon footprint quantifies the effect of atmospheric warming, which is represented in metric tonnes of carbon dioxide equivalent (tCO₂e). Additionally, it also quantifies various aspects of the energy performance of the asset. This object is available in API version 54.0 and later.

-   **[StnryAssetCrbnFtprntItm](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-stnryassetcrbnftprntitm.md)**  


    Represents the total tCO₂e emissions of individual fuel types, which are the child records of the stationary asset carbon footprint record. This object is available in API version 54.0 and later.

-   **[StnryAssetEnrgyUse](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-stnryassetenrgyuse.md)**  


    Represents the energy consumption related to stationary assets across multiple fuel types. This object is available in API version 54.0 and later.

-   **[StnryAssetEnvrSrc](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-stnryassetenvrsrc.md)**  


    Represents assets that are stationary in nature, use energy that can be recorded, and are the source of greenhouse gas emissions. This object is available in API version 54.0 and later.

-   **[StnryAssetWaterActvty](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-stnryassetwateractvty.md)**  


    Represents information about the water activities, such as withdrawal, consumption, or discharge that are related to the stationary assets. This object is available in API version 56.0 and later.

-   **[StnryAssetWaterFtprnt](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-stnryassetwaterftprnt.md)**  


    Represents information about the total volume of water from the water activities, such as withdrawal, consumption, or discharge that are related to the stationary assets. This object is available in API version 56.0 and later.

-   **[StnryAssetWtrFtprntItm](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-stnryassetwtrftprntitm.md)**  


    Represents information about the total volume of water from each water activity, such as withdrawal, consumption, or discharge related to the stationary assets. Each water activity is a child record of the stationary asset water footprint object. This object is available in API version 56.0 and later.

-   **[SocialContributionSum](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-socialcontributionsum.md)**  


    Represents information about social contributions made to political and non-political organizations belonging to financial and non-financial categories. This object is available in API version 57.0 and later.

-   **[Supplier](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-supplier.md)**  


    Represents information about the supplier that’s related to a climate-committed company. This object is available in API version 54.0 and later.

-   **[SupplierProduct](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-supplierproduct.md)**  


    Represents information that's used to track the products that are purchased from a supplier. This object is available in API version 56.0 and later.

-   **[SustainabilityCredit](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-sustainabilitycredit.md)**  


    Represents information about the sustainability credits that are a part of a sustainability purchase. This object is available in API version 56.0 and later.

-   **[SustainabilityPurchase](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-sustainabilitypurchase.md)**  


    Represents information related to the sustainability credits purchases such as carbon credits. This object is available in API version 56.0 and later.

-   **[SustainabilityScorecard](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-sustainabilityscorecard.md)**  


    Represents information about the annual sustainability scorecard of third-party organizations whose data is used to calculate scope 3 emissions. This object is available in API version 54.0 and later.

-   **[SustainabilityStakeholder](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-sustainabilitystakeholder.md)**  


    Represents the stakeholder for sustainability data, such as stakeholder for environmental, social, and governance data. This object is available in API version 64.0 and later.

-   **[SustainabilityTask](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-sustainabilitytask.md)**  


    Represents the tasks that the sustainability stakeholder does for a sustainability task group. This object is available in API version 64.0 and later.

-   **[SustainabilityTaskGroup](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-sustainabilitytaskgroup.md)**  


    Represents the group of sustainability tasks. This object is available in API version 64.0 and later.

-   **[SustainabilityUom](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-sustainabilityuom.md)**  


    Represents information about the additional unit of measure values defined by a customer. This object is available in API version 56.0 and later.

-   **[SustnMaterialUseSummary](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-sustnmaterialusesummary.md)**  


    Represents the circular economy information that a company discloses as part of ESRS E5 - Resource use and circular economy. This object is available in API version 65.0 and later.

-   **[SustnUomConversion](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-sustnuomconversion.md)**  


    Represents information about the unit of measure conversion for the additional fuel types defined by a customer. This object is available in API version 57.0 and later.

-   **[TaxDisclosureSummary](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-taxdisclosuresummary.md)**  


    Represents statistics about the disclosure of business entity information to all tax jurisdictions. This object is available in API version 57.0 and later.

-   **[VehicleAssetCrbnFtprnt](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-vehicleassetcrbnftprnt.md)**  


    Represents the total carbon emissions from vehicles. Carbon footprint quantifies the effect of atmospheric warming, which is represented in metric tonnes of carbon dioxide equivalent (tCO₂e). This object is available in API version 54.0 and later.

-   **[VehicleAssetEmssnSrc](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-vehicleassetemssnsrc.md)**  


    Represents assets that are mobile in nature, use energy that can be recorded, and are the source of greenhouse gas emissions. This object is available in API version 54.0 and later.

-   **[VehicleAssetEnrgyUse](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-vehicleassetenrgyuse.md)**  


    Represents the fuel consumption related to vehicles. This object is available in API version 54.0 and later.

-   **[WasteFootprint](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-wastefootprint.md)**  


    Represents the volume of aggregated waste and carbon emissions from waste generated either as part of operations or during the end- of- life of a product. This object is available in API version 54.0 and later.

-   **[WasteFootprintItem](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-wastefootprintitem.md)**  


    Represents the volume by waste type and disposal type of aggregated waste generated either as part of operations or during the end- of- life of a product. This object is available in API version 54.0 and later.

-   **[WstDispoEmssnFctrSet](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-wstdispoemssnfctrset.md)**  


    Represents the emissions factors for scope 3 waste handling. This object is available in API version 54.0 and later.

-   **[WstDispoEmssnFctrSetItm](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-wstdispoemssnfctrsetitm.md)**  


    Represents the individual emissions factors for scope 3 waste handling based on the waste type and disposal type. This object is available in API version 54.0 and later.

-   **[YearlyUsageTrkgDataGap](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-yearlyusagetrkgdatagap.md)**  


    Represents the percentage of gaps in the fuel usage data in a year. This object is available in API version 64.0 and later.


