---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f9451e0a1df40e1bd172d2d1ac33dbeaf6b57e89d69a88570137bae8b066e354
title: Integrate with SAP IS-U (Console Process Multipack)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_t_integrate_with_sap_is_u_286411.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_t_integrate_with_sap_is_u_286411.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8ec1d7961c2169f11cedf9d258a8155ede5ac941fec085eaee1b6753d12aa090
description: Many Energy & Utilities companies have traditional backend billing and metering systems that store a large amount of customer billing data. You wish to integrate these systems with the Energy & Utilities Contact Center Console.
products:
  - Energy and Utilities
release: "264"
---
# Integrate with SAP IS-U (Console Process Multipack)

Many Energy & Utilities companies have traditional backend billing and metering systems that store a large amount of customer billing data. You wish to integrate these systems with the Energy & Utilities Contact Center Console.

Before You Begin

- [Set Up the Energy & Utilities Contact Center Console Application](https://help.salesforce.com/s/articleView?id=ind.energy_t_get_started_with_energyutilities_contact_centerconsole_283385.htm&release=264.0.0&type=5 "Setting up Energy & Utilities Contact Center Console requires that you configure your Salesforce Org, download and deploy Console components, and configure permissions.").

The SAP IS-U Console Integration Multipack provides you the capability to integrate your Utility 360 Service Console with an SAP IS-U legacy billing system. This multipack is a collection of components such as OmniScripts, Data Mappers and Integration Procedures, which enables the necessary functionality required for the integration.

This integration can:

- Create and Manage a Customer
- Create new Contract
- Terminate Contract
- Request previous Meter Read
- Add Meter Read
- Request Rebill
- Request Billing Adjustment
- Place Account on Billing Hold

To add the console process SAP IS-U integration functionality to your org:

1. Visit the [Salesforce Industries Process Library](https://github.com/salesforce-industries-process-library/energy-utilities-cloud-integration-api-suite).
2. Download and install the following process from the Energy and Utilities Cloud Integration API Suite:
    
    - SAP IS-U Console Integration Multipack
    
    See [Downloading and Installing Processes](https://help.salesforce.com/s/articleView?id=ind.process_lib_downloading_and_installing_processes_33976.htm&type=5&language=en_US) for more information on how to install the business process.
3. Import the metadata ZIP file (containing Remote site settings,Named credential) to your org using IDX Workbench.
4. After importing the Metadata zip, In the Org Go to Setup --> Named Credentials --> Edit "SAP Connector" --> Update the URL field with the correct end point.
5. Refer the sample payload "SAP-Integration-Payload-Sample.xlsx" for configuring the Integration Procedure according to your endpoints.

After you have completed the deployment of the multipack, re-activate the following Omniscripts individually:

- VPLEnergyManualMeterRead
- VPLEnergyMakeComplaint
- VPL-MoveIn-WithoutCPQ
- VPLEnergyCreatePaymentPlan
- VPLEnergyUpdateCase
- VPL-MoveOut-WithoutCPQ

Your Salesforce org is now integrated with your backend billing system.