---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0552e19cef47c957bae6b14e9937079b7aafc058789a6b71ebabcffb7c06944d
title: Network Usage DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/dmos/c360dm-network-usage-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-network-usage-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b0e90d81431381a7475ef73d9a85f72af953b068ff5ffe7dbb641a62789b5134
products:
  - Data 360
---
# Network Usage DMO

The Network Usage DMO represents data that's transmitted over a network, such as a computer network or a telecommunications network. Network communications data stores details, such as source and destination IP addresses, timestamps, and data types (for example, TCP and UDP).

## API Name

`ssot__NetworkUsage__dlm`

## Category

Other

## Primary Subject Area

Communications

## Primary Key Label

Network Usage ID (`ssot__Id__c`).

## Relationships

| DMO Label                     | DMO Field Label | Cardinality       | Related DMO Label | Related DMO Field Label |
| ----------------------------- | --------------- | ----------------- | ----------------- | ----------------------- |
| Asset Service Level Objective | Asset ID        | Many To One (N:1) | Network Usage     | Asset ID                |

## Fields

| Label                                     | API Name                                     | Description                                                                                                                                                                                                                                                               | Data Type                              |
| ----------------------------------------- | -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------- |
| Data Source: Org / Field Label. Required. | Data Source: Org / Field API Name. Required. | Data Source:Original Content. Required.                                                                                                                                                                                                                                   | Data Source: Org / Data Type Required. |
| Account                                   | `ssot__AccountId__c`                         | The ID of the account related to the network usage.                                                                                                                                                                                                                       | Text                                   |
| Asset                                     | `ssot__AssetId__c`                           | The ID of the asset related to the network usage.                                                                                                                                                                                                                         | Text                                   |
| Average Availability (%)                  | `ssot__AverageAvailabilityNumber__c`         | The percentage representing the average time a service is operational and accessible over a specified period. Higher percentages reflect more consistent and reliable performance.                                                                                        | Number                                 |
| Average Call Drop Rate (%)                | `ssot__AverageCallDropRate__c`               | The percentage of calls that are unexpectedly terminated or dropped before completion during a specified period. A lower rate indicates better call stability and reliability, essential for evaluating network performance.                                              | Number                                 |
| Average Call Setup Success Rate (%)       | `ssot__AverageCallSetupSuccessRate__c`       | The percentage of successful call setups out of the total call attempts over a specified period. A higher rate indicates a more reliable network, ensuring users can establish calls without issues.                                                                      | Number                                 |
| Average Error Rate (%)                    | `ssot__AverageErrorRate__c`                  | The percentage of data packets corrupted during transmission. A lower error rate indicates better network quality and reliability, ensuring accurate data communication.                                                                                                  | Number                                 |
| Average Jitter (ms)                       | `ssot__AverageJitterNumber__c`               | The average variation in packet arrival times, measured in milliseconds, over a specified period. Indicates the stability and consistency of the network connection.                                                                                                      | Number                                 |
| Average Latency (ms)                      | `ssot__AverageLatencyNumber__c`              | The average time, measured in milliseconds, it takes for a data packet to travel from the source to the destination across the network over a specified period. Indicates the responsiveness of the network connection.                                                   | Number                                 |
| Average Mean Opinion Score (MOS)          | `ssot__AverageMeanOpinionScoreNumber__c`     | The average score that represents the perceived quality of voice or video calls as rated by users on a scale of 1 to 5 over a specified period.                                                                                                                           | Number                                 |
| Average Packet Loss (%)                   | `ssot__AveragePacketLossNumber__c`           | The percentage of data packets that are lost or fail to reach their destination out of the total number of packets transmitted over the network during a specified period.                                                                                                | Number                                 |
| Average Response Time (ms)                | `ssot__AverageResponseTimeNumber__c`         | The average time, measured in milliseconds, it takes for the service provider to respond to a service request or a support ticket over a specified period. Lower response times indicate faster service, improving customer satisfaction, and efficiency.                 | Number                                 |
| Average Throughput Download (bps)         | `ssot__AverageThroughputDownloadNumber__c`   | The average rate, measured in bits per second (bps), at which data is successfully received from the network by a user over a specified period. Higher values indicate a greater capacity to transfer data quickly and efficiently from the network to the user's device. | Number                                 |
| Average Throughput Upload (bps)           | `ssot__AverageThroughputUploadNumber__c`     | The average rate, measured in bits per second (bps), at which data is successfully sent from a user to the network over a specified period. Higher values indicate a greater capacity to transfer data quickly and efficiently from the user's device to the network.     | Number                                 |
| Average Time To Repair (TTR)              | `ssot__AverageTimeToRepairNumber__c`         | The average time it takes to diagnose and fix a network issue or failure from the moment it is reported until normal service is restored, measured over a specified period. Lower TTR indicates faster resolution, enhancing reliability and user satisfaction.           | Number                                 |
| Data Source                               | `ssot__DataSourceId__c`                      | The origin of the data used for analysis, monitoring, or reporting. This includes network devices, servers, monitoring tools, and user devices.                                                                                                                           | Text                                   |
| Data Source Object                        | `ssot__DatSourceObjectId__c`                 | A specific entity or component within a data source that provides detailed information or metrics for analysis.                                                                                                                                                           | Text                                   |
| Destination Address                       | `ssot__DestinationAddress__c`                | The endpoint or address that received the usage, important for understanding the target or service accessed.                                                                                                                                                              | Text                                   |
| Duration                                  | `ssot__DurationNumber__c`                    | The total time span of the usage event.                                                                                                                                                                                                                                   | Number                                 |
| Duration Unit of Measure                  | `ssot__DurationVolumeUOMId__c`               | The unit used to quantify the total time span of a usage event, typically measured in seconds or minutes, depending on the service type.                                                                                                                                  | Text                                   |
| Internal Organization                     | `ssot__InternalOrganizationId__c`            | A reference ID to the business unit or other internal organization that owns the network usage.                                                                                                                                                                           | Text                                   |
| Network Activity Type                     | `ssot__NetworkActivityType__c`               | The specific category of actions and events occurring within a network.                                                                                                                                                                                                   | Text                                   |
| Network Location                          | `ssot__NetworkLocationName__c`               | The physical or network location where the service usage occurred, useful for regional analysis and troubleshooting.                                                                                                                                                      | Text                                   |
| Network Usage End Date Time               | `ssot__NetworkUsageStartEndTime__c`          | The specific date and time when a network usage event or session ends.                                                                                                                                                                                                    | DateTime                               |
| Network Usage Id                          | `ssot__Id__c`                                | A unique identifier assigned to each network usage event.                                                                                                                                                                                                                 | Text                                   |
| Network Usage Start Date Time             | `ssot__NetworkUsageStartDateTime__c`         | The specific date and time when a network usage event or session starts.                                                                                                                                                                                                  | DateTime                               |
| Protocol                                  | `ssot__ProtocolName__c`                      | The protocol used for the service, dictating the rules for data exchange between the source and destination.                                                                                                                                                              | Text                                   |
| Source Address                            | `ssot__SourceAddress__c`                     | The Originating endpoint or address of the usage, critical for identifying the user's device or entry point into the network.                                                                                                                                             | Text                                   |
| Usage Volume                              | `ssot__UsageVolumeNumber__c`                 | The specific date and time when a network usage event or session starts.                                                                                                                                                                                                  | Number                                 |
| Usage Volume Unit Of Measure              | `ssot__UsageVolumeUOMId__c`                  | The unit used to quantify the volume of network usage, such as bytes, kilobytes, megabytes, or gigabytes.                                                                                                                                                                 | Text                                   |
