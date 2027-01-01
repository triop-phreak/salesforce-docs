---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c44a8267a9a6b09df84ca3f207ebf3e7158ed23f9ee1db421482fb27e5aed9ce
title: Add State Model Components to an Existing Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/os_add_state_model_components_to_an_existing_record_page_180517.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.os_add_state_model_components_to_an_existing_record_page_180517.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9e1b50323ef06c771126926543a52ae1bb6a6b0d732f8cfa0fb2f9023a1352bf
description: Vlocity provides special components for State Models that display states and rule results. Including these components in the record page for the base object is recommended. You can add them to an existing record page.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Add State Model Components to an Existing Record Page

Vlocity provides special components for State Models that display states and rule results. Including these components in the record page for the base object is recommended. You can add them to an existing record page.

1. In Setup, in the Object Manager, click the object name.
2. Click **Lightning Record Pages**, and click the name of the page.
3. Click **Edit**.
4. Scroll to the bottom of the Components list.
5. Drag the **Vlocity State Transition** and **Vlocity Rules Log** components into the page.
6. To use [Underwriting Rules](https://help.salesforce.com/s/articleView?id=ind.insurance_underwritingworkflowrules_607457.htm&type=5&language=en_US) along with State Transition Rules, click the **Vlocity State Transition** component and change the **Get State Rules Class Name** value to `InsuranceRuleService`.Underwriting (Workflow) Rules
7. To use Underwriting Rules along with State Transition Rules, click the **Vlocity Rules Log** component and change the **Get Rules Log Class Name** value to `InsuranceRuleService`.Underwriting (Workflow) Rules
8. Click **Save**. Click **Back** to return to the Object Manager.

[Add the Base Object and State Field Names to the State Model Object](https://help.salesforce.com/s/articleView?id=ind.os_add_the_base_object_and_state_field_names_to_the_state_model_object_180665.htm&release=264.0.0&type=5 "The State Model object definition must reference the API names of all base objects and their state fields.")