---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ec581158deeb929c8643892250fabfa6000833c6925563a17ddcb6930ef20e41
title: Add the Base Object and State Field Names to the State Model Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/os_add_the_base_object_and_state_field_names_to_the_state_model_object_180665.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.os_add_the_base_object_and_state_field_names_to_the_state_model_object_180665.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 84087aeae014f4ffc103e65868f8c1a124b54003bc9a8720b31bde1e82d48461
description: The State Model object definition must reference the API names of all base objects and their state fields.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Add the Base Object and State Field Names to the State Model Object

The State Model object definition must reference the API names of all base objects and their state fields.

To add the Report\_Card\_\_c object and the State\_\_c field to the State Model object definition:

1. Click **Object Manager** to go to the list of objects.
2. In the Quick Find box, type model to filter the list, then click **Vlocity State Model**.
3. Click **Fields & Relationships**.
4. Click **Object API Name** and scroll to the bottom of the page.
5. In the Values section, click **New**.
6. Type Report\_Card\_\_c and click **Save**.
7. Click **Fields & Relationships** again.
8. Click **Field API Name** and scroll to the bottom of the page.
9. In the Values section, click **New**.
10. Type State\_\_c and click **Save**.

This is the last task in the current workflow. For the next task in the parent workflow, see [Workflow for Creating a State Model, States, and Transitions](https://help.salesforce.com/s/articleView?id=ind.os_workflow_for_creating_a_state_modelstatesand_transitions_180716.htm&release=264.0.0&type=5 "A State Model consists of references to a base object and States. A State Model Version consists of State Transitions, State Rules, and Actions. Here you'll learn how to create the State Model, States, and State Transitions using the Report Card State Model as an example. Later you'll learn how to create State Rules and Actions.").