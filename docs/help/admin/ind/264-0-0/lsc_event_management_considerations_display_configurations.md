---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ec29a4e7f664feeecc49c8077eaff9bc2e3d4c368f789b9c9ef459e88c66a73f
title: Considerations for Managed Event Record Display
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_event_management_considerations_display_configurations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_considerations_display_configurations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 80769fc9a3eaaec7bdea66238f49405fe9b06e952dbcf58d92848d1ba16ab6dd
description: Learn about the Managed Event record's display configurations and constraints.
products:
  - Life Sciences
release: "264"
---
# Considerations for Managed Event Record Display

Learn about the Managed Event record's display configurations and constraints.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## Display Event Information

The workflow component has no configurable key field area. Use the record page and layouts to display the information that users need.

- Configure the Managed Event compact layout for fields shown in the Highlights Panel.
- Configure the assigned page layout for fields shown in the Record Detail component.
- Use the appropriate Event Management components and related lists for information stored on related records, such as expenses.

Event name, type, start and end dates, country and owner can be considered for the record page design, subject to the fields available in your org and the user's field access. Budget or approval information can depend on your configuration and isn't represented by one standard field.

The standard Salesforce Path 5-key field limit doesn't apply to the Life Sciences workflow. Any display limit belongs to the record-page component that you use. Fields displayed on the page are also separate from fields configured for editing in an Update Record action's dialog.

## Page Assignment and App Support

After activation, open an event using the intended app, user profile, and record type on each device that your users work on, such as desktop and iPad. Verify that the expected page, workflow and actions appear.

The Phone form-factor assignment is used for the Life Sciences Cloud mobile experience. It doesn't establish support in the standard Salesforce mobile app. Assigning a page to the Phone form factor also doesn't make every component on the page available in the Life Sciences Cloud mobile app. The mobile app shows only the Lightning components that are supported for Life Sciences Cloud mobile, and leaves out other components without showing an error. This applies even if Lightning App Builder lists Phone as a supported form factor for the component. For example, the Approval Work Items and Orchestration Work Guide components appear on desktop but not on the iPad. To check which components are supported, see [Supported Platform Features and Components](https://help.salesforce.com/s/articleView?id=ind.lsc_supported_platform_features_components.htm&release=264.0.0&type=5 "Learn which automation features Life Sciences Cloud supports in Lightning Experience and which automation features the Life Sciences Cloud mobile app supports. Also, learn which Salesforce Platform features, Lightning templates, and standard Lightning page components the Life Sciences Cloud mobile app supports.").

The Life Sciences Event Workflow component also can't be embedded directly in Experience Cloud. To learn more about supported surfaces and integration limitations, see [Event Management Workflow](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_workflow.htm&release=264.0.0&type=5 "Configure the event lifecycle, role-based actions, and record permissions with Life Sciences workflows. Use the Managed Event object's Status field and add the Life Sciences Event Workflow component to the Managed Event record page.").