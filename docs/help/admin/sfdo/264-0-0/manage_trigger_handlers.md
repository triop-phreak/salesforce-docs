---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d30a110ad86944275bbc4270a46ed809952e13c7437e2ffab351b274c28d8bc9
title: Manage Trigger Handlers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/manage_trigger_handlers.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.manage_trigger_handlers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f52597b8eddd1940453d03e9f76ef1974ff01e35ea45932654abe10e0c0ced9b
description: Trigger Handler records are a fundamental part of Table-Driven Trigger Management (TDTM). The Trigger Handler object is a Salesforce object like any other (Accounts, Contacts, etc.). Fields on the object manage the behavior of the triggers built within the TDTM framework. With just a few clicks, you can change the way your code behaves.
products:
  - Education Cloud
release: "264"
---
# Manage Trigger Handlers

Trigger Handler records are a fundamental part of Table-Driven Trigger Management (TDTM). The Trigger Handler object is a Salesforce object like any other (Accounts, Contacts, etc.). Fields on the object manage the behavior of the triggers built within the TDTM framework. With just a few clicks, you can change the way your code behaves.

For example, the Active field specifies if a piece of code, an Apex class, runs when it's called by the trigger. Load Order controls the sequence in which Apex classes for the same object run. Usernames to Exclude deactivates an Apex class, but only for the users you specify. These and other settings are controlled through fields on Trigger Handler records.

Your Education Data Architecture package includes a Trigger Handler record for each of the package's Apex classes; you don't have to create them when you install Education Data Architecture. For any custom Apex class that you plan to include in the TDTM framework, create a Trigger Handler record that references it so that you can accurately control the behavior of your code. We won't go into the details of how to create Apex classes for TDTM here—just remember that when you do, Trigger Handlers are part of the deployment process.

To prevent duplication of the automation caused by reentrancy, maintain one trigger per object.

For more information, see [Table-Driven Trigger Management (TDTM)](https://help.salesforce.com/s/articleview?id=sfdo.eda_tdtm_overview.htm).