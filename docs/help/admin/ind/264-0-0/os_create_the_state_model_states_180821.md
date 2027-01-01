---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fdfd247a1ffd19f6c8f7d8fde3ab23f21e87a85a834bed6580045238d1d1fcc0
title: Create the State Model States
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/os_create_the_state_model_states_180821.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.os_create_the_state_model_states_180821.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 589371afd8c7cce55e714b361f08598167d36a6ec51c9ceabd36c7d8196bf41f
description: The names of the States must match the picklist values of the state field of the base object.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create the State Model States

The names of the States must match the picklist values of the state field of the base object.

See [Configure the State Field](https://help.salesforce.com/s/articleView?id=ind.os_configure_the_state_field_180119.htm&release=264.0.0&type=5 "One of the fields in the base object must have values that match all the State Model's state names. (Additional values are allowed.) Using a text field is required, and using a picklist is recommended. If you are using Asset, Contract, Quote, InsuranceClaim__c, or Application__c, a Status field already exists for this purpose, and you can add values to it if necessary. If the Status field isn't suitable for your State Model or you are using a different object, you can choose a different field or create a new one.").

To create the States in the Report Card State Model:

1. In the Vlocity State section of the Report Card State Model page, click **New**.
2. In the State Name field, type Enrolled.
3. Click **Save & New**.
4. Repeat the previous two steps to create the following states: Incomplete, Completed, Passed, and Failed. After naming the last state, click **Save**.

[Important State Transition Settings](https://help.salesforce.com/s/articleView?id=ind.os_important_state_transition_settings_180855.htm&release=264.0.0&type=5 "When creating State Transitions, it's important to specify default and alternate transitions and transition completion criteria.")