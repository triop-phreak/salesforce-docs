---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c7e1264d2f89eb3de04d48944c2752c51753510fa850b1bce8edbbe6696490a4
title: Harmonized Interaction Launcher and Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_harmonized_interaction_launcher_and_console_5038.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_harmonized_interaction_launcher_and_console_5038.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6808a6940d4c7611e5ca66f83483bd18d0461163da037d69c08d7186bfba8c22
description: The processes in the interaction launcher now write to the native Financial Services Cloud Insurance Policy object instead of the Asset object.
products:
  - Insurance
release: "264"
---
# Harmonized Interaction Launcher and Console

The processes in the interaction launcher now write to the native Financial Services Cloud Insurance Policy object instead of the Asset object.

Where: This feature is available in the Insurance Application Suite under Voluntary Benefits Application. The harmonized workflows are available to anyone with a Salesforce FSC license.

Why: We're working to create one unified data model for Vlocity Insurance built on Salesforce FSC. While you don't have to move to this data model, going forward our new features will be built on it.

How: This component is now harmonized with the Financial Services Cloud Insurance Policy object. Your insurance policy data is stored on standard Insurance Policy objects using standard fields. The Harmonized Interaction Launcher and Console is built using different OmniScripts, Data Mappers and Integration Procedures.