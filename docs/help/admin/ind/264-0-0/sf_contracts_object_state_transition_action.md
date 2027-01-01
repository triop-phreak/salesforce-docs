---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 43cd7b213345d96b9023914d4f57a87df3a85bd27ac3462a3a96928e3e202f91
title: Object State Transition Action in Salesforce Contracts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_object_state_transition_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_object_state_transition_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4408d03929d4b315a8bc60ece5dee865e2abcabb996872a8f0de60783c52cfc0
description: Object State Transition Action represents a junction between Object State Transition and Object State Action Definition. State transition determines the valid transition of an object from one state to another and the state action determines which action triggers which state transition.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Object State Transition Action in Salesforce Contracts

Object State Transition Action represents a junction between Object State Transition and Object State Action Definition. State transition determines the valid transition of an object from one state to another and the state action determines which action triggers which state transition.

You can create multiple object state transition actions for an object state action definition and vice versa.

## Create an Object State Transition Action

To link the Object State Action Definition and Object State Transition, create an object state transition action.

1. From the App Launcher, find and select **Object State Transition Action**.
2. Click **New**.
3. Enter these details:
    
    - Name: The display name of the object state action transition.
    - Display Sequence: Determines the display order of the object state action buttons for the associated state transition. Enter a whole number greater than 0.
    - Object State Definition: The object state definition to associate with the contract record.
    - Object State Transition: The object state transition to associate with the contract record. Ensure that the selected state transition belongs to the same object state definition.
    - Object State Action Definition: The object state action definition to associate with the contract record.
    - Active: Select to activate the object state transition action.
4. Save your changes.