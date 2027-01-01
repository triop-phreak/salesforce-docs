---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d2a6b4967d6232ca71af6cefae54619db4ac68d2700dc223f6d5b4ebedb989af
title: Manufacturing Cloud Telematics Data Model Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_datacloud_telematics_data_model_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_datacloud_telematics_data_model_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c9a7bda1a63f736bb15091b441816a2928babaabe5a428de6a3291987819a1ca
description: Manufacturing telematics data model objects help manufacturers model and store data on asset operations, operator behavior, and types of faults and issues encountered during asset usage. The Salesforce Standard Data Model SSOT package contains telematics data model objects that manufacturing companies can use if use Manufacturing Cloud and Data 360 in their org.
products:
  - Manufacturing
release: "264"
---
# Manufacturing Cloud Telematics Data Model Objects

Manufacturing telematics data model objects help manufacturers model and store data on asset operations, operator behavior, and types of faults and issues encountered during asset usage. The Salesforce Standard Data Model SSOT package contains telematics data model objects that manufacturing companies can use if use Manufacturing Cloud and Data 360 in their org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</p>
          </td>

        </tr>
      </tbody>
    </table>

Create data streams to ingest the asset telematics data from external telematics service companies into Data 360. Data ingested by all data streams is written to data lake objects (DLOs). You can then map the data lake objects to the predefined data model objects to organize the unrefined data. You don’t need to store this high-volume data in your CRM org. You can keep refreshing this data in Data 360 in near real-time, and create critical insights around operator performance and asset health. The insights help you make data-driven decisions and create personalized and targeted customer services.

You can use the telematics data model objects for these use cases.

- Analyze asset operator behavior by tracking metrics such as phone usage, smoking, and idling. To identify trends from this data, you can create reports, segment, and calculated insights.
- Monitor asset performance and health metrics to maximize asset uptime and identify potential fault events. Keep an eye on key metrics such as operator violations, critical events, and fault events, and trigger workflows to take immediate actions on violations and events.
- Examine asset condition and output metrics to optimize asset maintenance schedules and maximize asset output. Track metrics such as asset temperature, pressure, vibrations, usage, output power, and activation status.
- Track metrics on asset fleet and trip metrics to make data-driven decisions on asset operations.

- **[Asset Operation Data Model Object](https://help.salesforce.com/s/articleView?id=ind.mfg_datacloud_dmo_assetoperation.htm&release=264.0.0&type=5)**  
    Use the Asset Operation telematics data model object in Data 360 to store data related to the operation cycle of an asset. To bring in the data related to assets such as generators, forklifts, or conveyor belts, use this object to represent the details of an operation cycle of the asset.
- **[Asset Operation Operator Behavior Data Model Object](https://help.salesforce.com/s/articleView?id=ind.mfg_datacloud_dmo_assetoperationoperatorperformance.htm&release=264.0.0&type=5)**  
    To store data about an operator’s performance during a single run of an asset, use the Asset Operation Operator Behavior telematics data model object in Data 360. To bring in data related to assets such as generators, forklifts, or conveyor belts, use this object to represent the performance of the asset operator for each shift.
- **[Asset Performance Summary Data Model Object](https://help.salesforce.com/s/articleView?id=ind.mfg_datacloud_dmo_assetperformance.htm&release=264.0.0&type=5)**  
    Use the Asset Performance telematics data model object in Data 360 to store data about an asset’s performance over a period. To bring in data related to assets such as generators, forklifts, or conveyor belts, use this object to represent the performance summary of the asset.
- **[Asset Telematics Event Data Model Object](https://help.salesforce.com/s/articleView?id=ind.mfg_datacloud_dmo_assettelematicsevent.htm&release=264.0.0&type=5)**  
    Use the Asset Telematics Event telematics data model object in Data 360 to store data about critical, non-critical, or actionable events triggered by sensors in an asset. If you ingest telematics information about asset operator behavior, use this object. You can apply transformations to the raw sensor data in Data 360 and build actionable segments and insights that help you personalize notifications, offers, and marketing journeys for the customer.
- **[Asset Telematics Event Fault Cd Mapping Data Model Object](https://help.salesforce.com/s/articleView?id=ind.mfg_datacloud_dmo_eventfaultcodemapping.htm&release=264.0.0&type=5)**  
    Use the Asset Telematics Event Code Mapping telematics data model object in Data 360 to store data about the relationship between fault codesets and telematics events for an asset. You can ingest and store telematics events such as generator overheating, sensor malfunctions, mechanical faults, or fuel leaks in Data 360. You can then use these events to analyze the fault and the resolution, and to build diagnostic insights. Each event must be related to an existing fault codeset in the system that uniquely identifies the type of issue frequently encountered for assets.
- **[Operator Performance Summary Data Model Object](https://help.salesforce.com/s/articleView?id=ind.mfg_datacloud_dmo_operatorperformance.htm&release=264.0.0&type=5)**  
    Use the Operator Performance Summary telematics data model object in Data 360 to store data about an operator’s performance over a period. To bring in data related to assets such as generators, forklifts, or conveyor belts, use this object to represent the operator’s performance summary.
- **[Telematics Provider Data Model Object](https://help.salesforce.com/s/articleView?id=ind.mfg_datacloud_dmo_telematicsprovider.htm&release=264.0.0&type=5)**  
    Use the Telematics Provider data model object to store data about the telematics services company that generates and communicates asset sensor data to Salesforce.