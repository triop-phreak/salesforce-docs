---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 753dc0e0d77096c41d8ccdfeddaf6508b22d19063dfd2fadccd837d1d7727575
title: Show Data in the Energy Savings Chart
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_pmc_overall_energy_savings_chart.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_pmc_overall_energy_savings_chart.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b55e6ac26a972723d0e5df2980cde01bb1e371323e3d2658d93d3b62e2ca62b8
description: The Overall Energy Savings chart shows the overall energy savings achieved by the program, and the distribution of energy savings across the products associated with the program. Some products such as Electric Vehicles may have benefits that cannot be measured by energy savings data.
products:
  - Energy and Utilities
release: "264"
---
# Show Data in the Energy Savings Chart

The Overall Energy Savings chart shows the overall energy savings achieved by the program, and the distribution of energy savings across the products associated with the program. Some products such as Electric Vehicles may have benefits that cannot be measured by energy savings data.

![Overall Energy Savings Chart](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/energy_utilities/images/energy_pcm_overallenesavings.png)

The Overall Energy Savings Chart shows data from the Indicator Definition object associated with ProgramProduct objects. The sample data includes two Indicator Definition Records:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Object: Indicator Definition"><caption>Object: Indicator Definition</caption> <colgroup><col style="width:25%"> <col style="width:25%"> <col style="width:25%"> <col style="width:25%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Field</td><td class="slds-cell-wrap" style="vertical-align:top;">Name</td><td class="slds-cell-wrap" style="vertical-align:top;">Unit Of Measure</td><td class="slds-cell-wrap" style="vertical-align:top;">Status</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Data</td><td class="slds-cell-wrap" style="vertical-align:top;">Overall Energy Savings</td><td class="slds-cell-wrap" style="vertical-align:top;">Kilowatt-hour</td><td class="slds-cell-wrap" style="vertical-align:top;">Active</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td><td class="slds-cell-wrap" style="vertical-align:top;">Incentive Budget Spent</td><td class="slds-cell-wrap" style="vertical-align:top;">US Dollars</td><td class="slds-cell-wrap" style="vertical-align:top;">Active</td></tr></tbody></table>

The chart shows Overall Energy Savings because the Indicator Assignments Type fields in the associated Indicator Assignment objects are set to Program Product.

![Overall Energy Savings Indicator Definition](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/energy_utilities/images/ene_pmc_indicatordefobject.png)

If multiple Indicator Definition records were configured, the FlexCard shows only one of them.

Suppose you have a Program Product called Insulator. To create a chart, you must:

- Create an Indicator Definition record. For example:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Object: Indicator Definition"><caption>Object: Indicator Definition</caption> <colgroup><col style="width:33.33333333333333%"> <col style="width:33.33333333333333%"> <col style="width:33.33333333333333%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Field Name</td><td class="slds-cell-wrap" style="vertical-align:top;">Unit Of Measure</td><td class="slds-cell-wrap" style="vertical-align:top;">Status</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">NewDefinition</td><td class="slds-cell-wrap" style="vertical-align:top;">BTU</td><td class="slds-cell-wrap" style="vertical-align:top;">Active</td></tr></tbody></table>
- Create an Indicator Assignment record, and then set the Indicator Definition to the one you created and the Indicator Assignment Type to Program Product. In the Program Product field, enter Insulator. For example:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Object: Indicator Assignment"><caption>Object: Indicator Assignment</caption> <colgroup><col style="width:20%"> <col style="width:20%"> <col style="width:20%"> <col style="width:20%"> <col style="width:20%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Field Name</td><td class="slds-cell-wrap" style="vertical-align:top;">Indicator Definition</td><td class="slds-cell-wrap" style="vertical-align:top;">Indicator Assignment Type</td><td class="slds-cell-wrap" style="vertical-align:top;">ProgramProduct</td><td class="slds-cell-wrap" style="vertical-align:top;">Status</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">NewAssignment</td><td class="slds-cell-wrap" style="vertical-align:top;">NewDefinition</td><td class="slds-cell-wrap" style="vertical-align:top;">Program Product</td><td class="slds-cell-wrap" style="vertical-align:top;">Insulator</td><td class="slds-cell-wrap" style="vertical-align:top;">Active</td></tr></tbody></table>
- Create an Indicator Performance Period, and then set the Indicator Assignment field to the one you created. For example:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Object: Indicator Performance Period"><caption>Object: Indicator Performance Period</caption> <colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Field Name</td><td class="slds-cell-wrap" style="vertical-align:top;">Indicator Assignment</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">NewPerformancePeriod</td><td class="slds-cell-wrap" style="vertical-align:top;">NewAssignment</td></tr></tbody></table>
- Clone FlexCard EnergyUtilitiesPMCProgramSummary and edit the datasource to include the new data. The Integration Procedure EnergyUtilitiesPMC/RetrieveDashboardData is the datasource for the Overall Energy Savings Chart FlexCard. The integration procedure contains
    
    - An Integration Procedure EnergyUtilitiesPMC/GetProgramOutcomeData which fetches all the outcome data. You must configure the associated Data Mapper component.
    - TransformationApplicationData component that ensures that all the data is in a format that is expected by the FlexCard.
- Drop the cloned FlexCard in the parent FlexCard EnergyUtilitiesPMCProgramSummaryCharts.

For more information on working with OmniStudio components, see:

- [OmniStudio FlexCards](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_flexcards_24388.htm&type=5&language=en_US)
- [OmniStudio Integration Procedures](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_integration_procedures_48334.htm&type=5&language=en_US)
- [OmniStudio Data Mappers](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_dataraptors_45587.htm&type=5&language=en_US)
- [OmniStudio Lightning Web Components](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_lightning_web_components_58153.htm&type=5&language=en_US)