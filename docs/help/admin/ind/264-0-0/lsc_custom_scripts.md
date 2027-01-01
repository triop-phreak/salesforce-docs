---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a952ec132694279762eafcac6e89308f046885341e1579236933b1154f0b371e
title: Custom Scripts for Life Sciences
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_custom_scripts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_custom_scripts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ad864d6c648416c85bff1835f61c5a3a4e1734345b69e461a7e95db977dc4323
description: Custom scripts are programmatic tools for data validation across workflow management and visit management in Life Sciences Customer Engagement. Custom scripts are supported on desktop and both online and offline in the Life Sciences Cloud mobile app.
products:
  - Life Sciences
release: "264"
---
# Custom Scripts for Life Sciences

Custom scripts are programmatic tools for data validation across workflow management and visit management in Life Sciences Customer Engagement. Custom scripts are supported on desktop and both online and offline in the Life Sciences Cloud mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

Custom scripts run during Life Sciences workflow and visit actions to support more complex business scenarios than standard Salesforce validation rules. Unlike Salesforce validation rules, custom scripts consolidate validation logic and can query any accessible database data, rather than only related records. Custom scripts also offer more dynamic user feedback, providing warnings and custom error messages when users perform actions.

You can create these types of custom scripts.

- **Checklist**: Use checklist scripts in Life Sciences Customer Engagement workflows. Checklist scripts help users understand all of the steps to take before they can move to the next stage in the workflow. These scripts run when a user clicks the info icon on Record Update actions.
- **Validation**: Use validation scripts in Life Sciences Customer Engagement workflows. Validation scripts make sure that business rules are met before users can move a record to the next stage in a workflow. These scripts run when a user runs any workflow action.
- **Visit Action Validation**: Visit action validation scripts validate business rules and run when a user saves, signs, or submits a visit. Validations run only for the Save, Submit, and Sign actions. Save validation also runs for child visits and for saves triggered by actions such as starting a remote session. Validations don't run for the Withdraw action.

## Event Management Readiness and Checklist Guidance

Event Management doesn't supply readiness checks for each lifecycle stage. Author checklist and validation scripts for the rules your organization requires, then assign them to the Managed Event workflow object.

For example, a checklist can report whether an event has a location. A validation script can block Submit for Approval when that location is missing. The checklist communicates readiness; the validation enforces the rule when the workflow action runs. Configure both if you need both experiences.

Checklists are opened from an Update Record action's information icon. They aren't configurable per-stage Guidance for Success text. Standard Salesforce Path guidance limits don't apply to this experience.

An API call, import or integration that updates event fields doesn't automatically run these scripts. Implement required server-side rules separately. This distinction doesn't remove other built-in Event Management integrity or compliance validations.

For more information on registration and refresh steps, see [Add Custom Scripts for Life Sciences](https://help.salesforce.com/s/articleView?id=ind.lsc_workflow_create_custom_scripts.htm&release=264.0.0&type=5 "Custom scripts help you make sure that Life Sciences records meet your business rules. Each time a user performs an action that's part of a Life Sciences workflow, validation scripts run to prevent incorrect actions or alert users about errors. Checklist scripts show an info icon on Update Record actions so that users can see the next steps to take in the workflow. Visit action validation scripts validate business rules when a user saves, signs, or submits a visit.")

- **[Understand the Format and Output for Life Sciences Custom Scripts](https://help.salesforce.com/s/articleView?id=ind.lsc_custom_scripts_format.htm&release=264.0.0&type=5)**  
    Understand the format and output for custom scripts in Life Sciences Customer Engagement.
- **[Best Practices for Life Sciences Custom Scripts](https://help.salesforce.com/s/articleView?id=ind.lsc_custom_scripts_best_practices.htm&release=264.0.0&type=5)**  
    Follow these best practices when you create custom scripts for Life Sciences Customer Engagement.
- **[Test Custom Scripts for Life Sciences](https://help.salesforce.com/s/articleView?id=ind.lsc_custom_scripts_test.htm&release=264.0.0&type=5)**  
    Because custom scripts aren’t typical Lightning web components, you can’t test them in the same way. Write custom Jest tests to test the Lightning web components that you create as custom scripts for Life Sciences Customer Engagement.
- **[Troubleshoot Custom Scripts for Life Sciences](https://help.salesforce.com/s/articleView?id=ind.lsc_custom_scripts_troubleshoot.htm&release=264.0.0&type=5)**  
    To troubleshoot and debug custom scripts for Life Sciences Customer Engagement, use Chrome Developer Tools. The Console tab shows log information, while the Network tab helps monitor network requests, responses, and performance.
- **[Custom Scripts for Managed Events](https://help.salesforce.com/s/articleView?id=ind.lsc_workflow_custom_scripts_managed_events.htm&release=264.0.0&type=5)**  
    Find out more about the custom scripts you can use for Event Management workflows.
- **[Visit Action Validation Scripts](https://help.salesforce.com/s/articleView?id=ind.lsc_custom_scripts_example_visit_action_validation_script.htm&release=264.0.0&type=5)**  
    Visit action validation scripts help make sure that users follow business rules before saving, signing, or submitting a visit. These scripts run when the user selects the Save, Sign, or Submit action.
- **[Life Sciences Custom Scripts Reference](https://help.salesforce.com/s/articleView?id=ind.lsc_custom_scripts_reference.htm&release=264.0.0&type=5)**  
    Understand the available JavaScript classes, functions, and variables that you can include in a Lightning web component for custom scripts in Life Sciences Customer Engagement.