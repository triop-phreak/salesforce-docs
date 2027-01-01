---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3edbf5e9782569b13e287acfef8562b5336916178e3fa60d9ccd596012d23b09
title: Configure FlexCard Data Sources
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_configure_the_data_sources_of_flexcards.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_configure_the_data_sources_of_flexcards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a50a0c3429849a3522c4585a2cd212bcd213e153c8a387a967f105e04714a344
description: Configure the OmniStudio FlexCards on Program Management Console for your programs.
products:
  - Energy and Utilities
release: "264"
---
# Configure FlexCard Data Sources

Configure the OmniStudio FlexCards on Program Management Console for your programs.

The Program Management Console uses Integration Procedures and Data Mappers to fetch data in real time from the underlying data model. You can configure the data sources based on your project requirements.

Refer to the parent FlexCards of the section that you want to customize before you configure the data sources.

1. In the App Launcher, search for Flexcards, and click **OmniStudio FlexCards.**
2. In the Find in page box, enter the name of the FlexCard that you want to customize.
    
    For example, enter EnergyUtilitiesPMCProgramDetail.
3. Click the active version of the card.
4. To find the data source for this FlexCard, in the right panel, click **Setup**.
5. In the Data Source section, note the data source type and the name.
    
    For example, for the EnergyUtilitiesPMCProgramDetail FlexCard, the data source is the Integration Procedure EnergyUtilitiesPMC\_GetProgramDetails.
6. Configure the data source by opening the OmniStudio component from the App Launcher.
    
    For example, from the App Launcher open **OmniStudio Integration Procedures**, and then search for **EnergyUtilitiesPMC\_GetProgramDetails**.

See Also:

- [OmniStudio FlexCards](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_flexcards_24388.htm&type=5&language=en_US)
- [OmniStudio Integration Procedures](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_integration_procedures_48334.htm&type=5&language=en_US)
- [OmniStudio Data Mappers](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_dataraptors_45587.htm&type=5&language=en_US)
- [OmniStudio Lightning Web Components](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_lightning_web_components_58153.htm&type=5&language=en_US)

- **[Program Management Console FlexCards](https://help.salesforce.com/s/articleView?id=ind.energy_flexcards_of_program_management_console.htm&release=264.0.0&type=5)**  
    Learn what OmniStudio FlexCards are used in Program Management Console.
- **[Show Data in the Energy Savings Chart](https://help.salesforce.com/s/articleView?id=ind.energy_pmc_overall_energy_savings_chart.htm&release=264.0.0&type=5)**  
    The Overall Energy Savings chart shows the overall energy savings achieved by the program, and the distribution of energy savings across the products associated with the program. Some products such as Electric Vehicles may have benefits that cannot be measured by energy savings data.