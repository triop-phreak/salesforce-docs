---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 12c4af67c5784a6fe4deaa42329de35574c59c627417b6ad97609849e42703f2
title: IT Admin Builds a CMDB with Discovery
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_use_case_build_cmdb_discovery.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_use_case_build_cmdb_discovery.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 33b197fee3c8c9c03233cc089692a87572c41ca27ba79d1510b010e3619e6e4d
description: Use Discovery to help an IT admin build a trustworthy configuration management database (CMDB) by inventorying configuration items (CIs) and their dependencies in a controlled portion of the IT environment.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# IT Admin Builds a CMDB with Discovery

Use Discovery to help an IT admin build a trustworthy configuration management database (CMDB) by inventorying configuration items (CIs) and their dependencies in a controlled portion of the IT environment.

## Use Case at a Glance

**Persona:** An IT admin responsible for configuration data, Discovery coverage, and CMDB quality

**Job to be done:** Discover assets, identify them consistently, create or update configuration items, and expose useful relationships without relying on manual inventory entry

**Starting point:** CMDB and Service Graph are provisioned, and Asset Discovery is available in Salesforce Go.

**Successful outcome:** A defined pilot scope produces current CIs without duplicates, with traceable sources and sufficient relationship data to support impact analysis.

Use this scenario to choose an initial Discovery scope, validate the resulting records, and determine when the data is reliable enough to expand. Follow the linked Help topics for detailed provisioning, installation, credential-management, and target-configuration procedures.

## Before You Begin

Confirm that CMDB and Service Graph are provisioned, CMDB and Asset Discovery are enabled, and the admin has the required access. See [Set Up Discovery using Salesforce Go](https://help.salesforce.com/s/articleView?id=service.it_srvcs_discovery_setup_salesforcego.htm&release=264.0.0&type=5 "Swiftly enable Salesforce Discovery to automate asset identification and synchronization in just a few steps by using Salesforce Go. Use the guided setup experience to turn on the Discovery feature, install the agentless discovery application, and configure targets and credentials. Reduce manual setup and ensure accurate CMDB population with a single activation flow.") for the activation process.

## Define a Trustworthy Pilot

Start with one inventory question and one bounded environment. For example, discover workstations in one office, servers in one subnet, remote endpoints in one pilot group, or selected cloud resources. A smaller scope makes identification, coverage, and relationship errors easier to detect before they affect the broader CMDB.

  
| **Pilot Decision** | **Question** | **Evidence of Readiness** |
| --- | --- | --- |
| CI scope | Which CI types support the first operational use case? | Required types and attributes exist in **CI Type Manager**. |
| Discovery method | For end-user devices, can Microsoft Intune or Jamf Pro supply the inventory? For other assets, do you need agentless scans or endpoint agents? | The selected source matches how those devices are already managed. Intune, Jamf, or the chosen scan method is entitled and reachable. |
| Identity | Which stable attributes distinguish one CI from another? | Identification rules use values such as serial number or MAC address. |
| Ownership | Who reviews newly discovered or changed records? | A named data owner can investigate exceptions and gaps. |
| Success measure | What proves that the pilot is useful? | Coverage, freshness, duplicate rate, required attributes, and relationship completeness have acceptance criteria. |

Discovery can populate CMDB from network, endpoint, virtual, cloud, and supported management-system sources. For a first end-user device inventory, start with Microsoft Intune or Jamf Pro. Those integrations pull managed Windows, macOS, and mobile devices from systems customers already use. Use agentless or agent-based scans when the target isn’t in Intune or Jamf. Select only the methods that match the environment and entitlements. See [Discover Devices from Microsoft Intune](https://help.salesforce.com/s/articleView?id=service.it_srvcs_discovery_intune_int.htm&release=264.0.0&type=5 "Discover devices managed in Microsoft Intune and synchronize key inventory data into CMDB. Keep Windows and mobile configuration items accurate and current by aligning CMDB records with Intune device data. Use Intune discovery to support reliable asset tracking and downstream IT service workflows that depend on trusted device information.") and [Discover Devices from Jamf Pro](https://help.salesforce.com/s/articleView?id=service.it_srvcs_discovery_jamf_overview.htm&release=264.0.0&type=5 "Discover Mac computers and mobile devices managed in Jamf Pro, and synchronize key inventory data into CMDB. Keep computer and mobile configuration items accurate and current by aligning CMDB records with Jamf Pro device data. Use Jamf discovery to support reliable asset tracking and IT service workflows that depend on trusted device information."). For how Discovery and CMDB work together, see [How CMDB and Discovery Work Together to Improve Asset Management](https://help.salesforce.com/s/articleView?id=service.it_srvcs_cmdb_discovery_flow.htm&release=264.0.0&type=5 "Understand how Configuration Management Database (CMDB) and discovery integrate to automate asset tracking, reduce data entry, and keep configuration data current across your IT environment.").

## Define Identification Rules Before You Scale

Define CI types and the attributes that the pilot requires before trusting scan results. Identification rules determine whether incoming data updates an existing CI or creates a new one. Incorrect or missing identifiers can create duplicate records, update the wrong asset, and weaken relationships and reporting.

Use stable identifiers that the selected source reliably supplies. Test representative assets that are new, already known, renamed, or reported by more than one source. Confirm that repeated scans update the intended CI instead of creating another record. See [Identification Rules in CMDB](https://help.salesforce.com/s/articleView?id=service.it_srvcs_cmdb_iden_rules.htm&release=264.0.0&type=5 "Maintain clean and reliable asset records in Configuration Management Database (CMDB) by using identification rules. Determine how the system identifies configuration items (CIs) when new data is added, either manually or through discovery. By matching key attributes like serial number or MAC address, identification rules prevent duplicates, reduce confusion, and ensure the right CI record gets updated.") for the canonical matching behavior.

Identification is not a general source-precedence or duplicate-merging engine. If sources disagree, investigate the source data and modeling decision rather than assuming that CMDB automatically selects a surviving value or merges existing duplicates.

## Discover and Validate the First Assets

Choose the collection method based on reachability. Agentless Discovery uses a Discovery Application on a Windows host, stored credentials, targets, probes, and scan jobs. Agent-based Discovery extends coverage to Windows, macOS, or Linux endpoints that aren't consistently reachable through network scans.

If the pilot manages laptops, Macs, or mobile devices, create an Intune or Jamf discovery target instead of starting with a network scan. Intune and Jamf run through Salesforce Flow and a registered connection. Each run creates or updates CIs from the MDM inventory. Review field mappings and identification rules before the first sync so devices match existing CIs instead of creating duplicates.

For each target, keep the initial scope narrow, choose the appropriate credentials and probe, and run the scan under the team's security practices. For more information about detailed installation and target procedures, see:

- 652868910280820633232821670507601149851513188037[Agentless Discovery for Scanning IT Assets](https://help.salesforce.com/s/articleView?id=service.it_srvcs_discovery_agntlss_disc_overview.htm&release=264.0.0&type=5 "Use agentless discovery to identify assets across on-premises, virtual, and cloud environments without installing software agents on each device. Do agentless discovery by using discovery applications, targets, probes, and scan jobs to collect system data through secure network protocols. After each scan, the collected information is processed and updated in CMDB to maintain accurate configuration data.")
- [Agent-based Discovery for Extended Device Coverage](https://help.salesforce.com/s/articleView?id=service.it_srvcs_discovery_agents.htm&release=264.0.0&type=5 "Use agent-based discovery to identify and track assets across environments that require installed monitoring. Discovery agents run on individual hosts to collect detailed hardware and software inventory, ensuring continuous and accurate updates to your Configuration Management Database (CMDB).")
- [Discover Devices from Microsoft Intune](https://help.salesforce.com/s/articleView?id=service.it_srvcs_discovery_intune_int.htm&release=264.0.0&type=5 "Discover devices managed in Microsoft Intune and synchronize key inventory data into CMDB. Keep Windows and mobile configuration items accurate and current by aligning CMDB records with Intune device data. Use Intune discovery to support reliable asset tracking and downstream IT service workflows that depend on trusted device information.")
- [Discover Devices from Jamf Pro](https://help.salesforce.com/s/articleView?id=service.it_srvcs_discovery_jamf_overview.htm&release=264.0.0&type=5 "Discover Mac computers and mobile devices managed in Jamf Pro, and synchronize key inventory data into CMDB. Keep computer and mobile configuration items accurate and current by aligning CMDB records with Jamf Pro device data. Use Jamf discovery to support reliable asset tracking and IT service workflows that depend on trusted device information.")

Review the scan as a data-quality checkpoint rather than treating completion as success. Compare discovered totals with expected inventory, inspect failed discoveries, and review assets under **All**, **New**, and **Updated**. Confirm that required fields are populated and that repeated scans update existing records. See [Monitor and Review Scan Jobs](https://help.salesforce.com/s/articleView?id=service.it_srvcs_discovery_monitor_scanjob.htm&release=264.0.0&type=5 "Monitor discovery progress and review scan results with scan jobs. Each scan job tracks the execution of a discovery target and provides detailed visibility into discovered assets, scan duration, and completion status. Use the scan job details to verify discovery coverage and ensure that your CMDB data remains accurate and up to date.") for the canonical scan-result sections.

## Connect Configuration Items into a Service View

Inventory becomes operationally useful when teams can understand dependencies. Discovery creates or updates configuration items. It does not create those relationships automatically. After the scan or MDM sync finishes, open Process Manager and run a Process Job to connect the discovered CIs—for example, an application that runs on a server or a workstation that connects through a network device. Validate relationship direction and remove links that don’t represent the actual environment. See [Process Manager for Analyzing Discovery Data](https://help.salesforce.com/s/articleView?id=service.it_srvcs_discovery_process_manager.htm&release=264.0.0&type=5 "Turn discovered configuration items into dependency-aware views with Process Manager. Process jobs connect applications, infrastructure, cloud resources, software, and virtualized environments in Configuration Management Database (CMDB).") and [Run a Process Job](https://help.salesforce.com/s/articleView?id=service.it_srvcs_discovery_run_prcsjob.htm&release=264.0.0&type=5 "Build dependency-aware views of your discovered infrastructure by running a process job. Select the job that maps the application, cloud, network, software, or virtualization relationships that you want to analyze in Configuration Management Database (CMDB).").

Use **Service Graph** to inspect upstream and downstream connections, assess change or outage impact, and identify missing links. A graph layout controls what appears; it doesn't create relationships that aren't recorded in CMDB. See [Visualize Configuration Item Relationships with Service Graph](https://help.salesforce.com/s/articleView?id=service.it_srvcs_cmdb_service_map.htm&release=264.0.0&type=5 "Use Service graph to view how a Configuration Item (CI) connects to other assets across your IT landscape. The visual map helps teams assess impact, identify dependencies, and troubleshoot issues faster. You can also use predefined or custom service graph layouts to focus on specific perspectives of a service."). Use Service Graph after Process Jobs have written the relationships you expect to see.

The adoption milestone occurs when a service team can use the pilot data to answer a practical question, such as which systems depend on an affected server. That requires Process Jobs to have created the relationships, not only a completed scan. A large CI count without stable identity, current attributes, and useful relationships is inventory volume rather than CMDB adoption.

## Monitor Data Quality and Expand Discovery

Record a baseline after the first successful scan: expected assets, discovered assets, new and updated CIs, failures, duplicates, missing required attributes, and validated relationships. Choose scan or agent intervals that match how quickly the environment changes instead of describing all Discovery data as real time.

Expand to another subnet, endpoint group, CI type, or source only after the current pilot meets its acceptance criteria. Continue monitoring source activity, first and latest discovery timestamps, CI history, scan outcomes, coverage, and freshness. For the canonical Discovery sequence and processing behavior, see [Learn the Discovery Lifecycle](https://help.salesforce.com/s/articleView?id=service.it_srvcs_discovery_lifecycle.htm&release=264.0.0&type=5 "Learn how discovery scans, identifies, and processes asset data to keep your CMDB accurate and complete. The discovery lifecycle defines the end-to-end flow from detecting assets to updating configuration items in CMDB. Understanding this flow helps you plan scan schedules, troubleshoot data gaps, and maintain visibility across your IT environment.").