---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee34edb19236235c1243ef0853481c62fb20d0e3231efa52f56fcffd3a62f8ea
title: Why Do I Receive Apex Errors When Changing a Contract Status?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_why_do_i_receive_apex_errors_when_changing_a_contract_status_.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_why_do_i_receive_apex_errors_when_changing_a_contract_status_.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9a1f3130b2be1df79d03c3d863bab8c93edcfcb02e6bb263b82ec0673df0d5ab
description: The Vlocity State Model (also referred to as the Vlocity Contract Model) is a feature that allows organizations to implement contract status transitional validation to ensure that contracts comply with complex processes and industry regulations.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Why Do I Receive Apex Errors When Changing a Contract Status?

The Vlocity State Model (also referred to as the Vlocity Contract Model) is a feature that allows organizations to implement contract status transitional validation to ensure that contracts comply with complex processes and industry regulations.

This topic introduces possible errors and their resolutions.

## Problem

Error: Apex trigger vlocity\_cmt.CmContract caused an unexpected exception, contact your administrator: vlocity\_cmt.CmContract: execution of BeforeUpdate caused by: vlocity\_cmt.StateTransitionService.NoActiveStateModelVersionAvailableException: No active state model version for Contract:Status: (vlocity\_cmt)

This error appears when there is no active Vlocity State record and the contract status is attempting to change values.

## Solution

To resolve this error, you must enable or create a Vlocity State Record on the Vlocity State object. You must also create at least one Vlocity Transition record associated with the Vlocity State record.

For more information, see [Configure the Contract State Model](https://help.salesforce.com/s/articleView?id=ind.v_contracts_configure_the_contract_state_model_376557.htm&release=264.0.0&type=5 "Contracts may have stringent compliance requirements. Therefore, you must follow specific rules regarding the Contract object. Certain actions can be performed by certain users, in certain states, and only certain state transitions are allowed. A Contract State Model defines the life cycle states for a contract of a specific Contract Type, as well as the valid state transitions. Use Vlocity Actions to move the contract between two valid states.").