---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a7d38985eb535f675c041f5348356a52d643f56f529a76657ea4e2151e25d84
title: Add a Screen Flow to an Authenticated Experience Cloud Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_distribute_external_community.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_distribute_external_community.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f6ebcf9f7dcbf7d7774781de49968fa523fbf8954d302fd52a203cc02c2a2743
description: To add a screen flow to a page on your authenticated Experience Cloud website, use an Experience Builder Flow component. Use this method if you have a customer portal or other website that requires users to log in to use.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Add a Screen Flow to an Authenticated Experience Cloud Site

To add a screen flow to a page on your authenticated Experience Cloud website, use an Experience Builder Flow component. Use this method if you have a customer portal or other website that requires users to log in to use.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

Before you begin, complete the tasks in [Experience Cloud](https://help.salesforce.com/s/articleView?id=experience.networks_overview.htm&type=5&language=en_US) to set up your user licenses and Experience Cloud site.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note To require that users log in to your Experience Cloud site, purchase Experience Cloud licenses.

This solution includes multiple roles and permission sets, which are listed in the linked topics that provide the instructions to complete the steps in Flow Builder, Experience Cloud, and Setup. To refer to this topic, bookmark this page or keep it open in a separate browser tab.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note

- Flows in Experience Cloud sites are supported through the Flow and Suggested Actions components.
- Flow creators can overwrite error messages with their own content.

1. In Flow Builder, create and activate a screen flow.
    
    See [Build a Flow](https://help.salesforce.com/s/articleView?id=platform.flow_build.htm&release=264.0.0&type=5 "After you model the process that you want to automate, design and build the flow in Flow Builder.") and [Screen Flows](https://trailhead.salesforce.com/content/learn/modules/screen-flows) in Trailhead.
2. In Experience Builder, add the Flow component to the section of the page where you want the screen flow to appear.
    
    See [Flow (Experience Builder Component)](https://help.salesforce.com/s/articleView?id=experience.rss_flow_component.htm&type=5&language=en_US).
3. In the property editor, configure the Flow component.
    1. From the Flow dropdown, select the active screen flow that you want to show on the page.
    2. If the flow includes variables that are available for input, the variable fields appear in the property editor. You can enter a value for each variable or leave the fields blank.
4. For record detail pages, if you want to send information about the record to the flow, select to pass that information to the flow.
    - To send the record ID to the flow, make sure that you have a text variable named `recordId` in your flow that's available for input. Then, in the flow property editor, under `recordId`, select **Pass record ID into this variable**.
    - To send the entire record to the flow, make sure that you have a record variable named `recordId` in your flow that's available for input. Then, in the flow property editor, under `recordId,` select **Pass all field values from the record into this flow variable.**. Here's an example of sending a record to a flow: [Flow Example: Use an Online Form to Create a Record](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_example_use_online_form_create_record.htm&release=264.0.0&type=5 "Create a screen flow that collects information about a new opportunity and then automatically creates an opportunity record. For example, on customer calls, your reps scramble to capture notes about customer interest in new products. They often use sticky notes, which are hard to read or get lost. Create an online form embedded on the case record page so they can quickly capture and confirm basic information. When they submit the form, the screen flow creates a new opportunity on the Account record that’s related to the case.")
5. If you want unauthenticated web visitors to complete the screen flow, grant guest user profile permission to the flow and to the Experience Builder site.
    
    See [Allow Guest Users to Access Flows](https://help.salesforce.com/s/articleView?id=experience.rss_flow_guestuser.htm&type=5&language=en_US) and [Guest User Setup Checklist](https://help.salesforce.com/s/articleView?id=platform.networks_guest_checklist.htm&type=5&language=en_US).
6. If your screen flow includes a data element, give object-level and field-level permissions to the guest user profile in Setup.
    
    See [Edit Object Permissions in Profiles](https://help.salesforce.com/s/articleView?id=platform.perm_sets_object_perms_edit.htm&type=5&language=en_US) and [Set Field Permissions in Permission Sets and Profiles](https://help.salesforce.com/s/articleView?id=platform.users_profiles_fls.htm&type=5&language=en_US).
7. Save your work.
8. In Experience Builder, publish your site and test your flow on your site.
    
    See [Publish Your Experience Builder Site Customizations](https://help.salesforce.com/s/articleView?id=experience.community_designer_publish.htm&type=5&language=en_US).

#### See Also

- [Limit User Access to Run Flows](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_security.htm&release=264.0.0&type=5 "Limit which users can run flows based on their user record, profile, or permission set. To apply more granular security to an individual flow, override the default behavior, then grant access to that specific flow based on user profile or permission set.")
- [Sharing Settings](https://help.salesforce.com/s/articleView?id=platform.managing_the_sharing_model.htm&language=en_US)
- [_Trailhead_: Display a Flow on a Page Outside Your Salesforce Org](https://trailhead.salesforce.com/content/learn/modules/screen_flow_distribution/screen_flow_distribution_external)
- [_Trailhead_: Grant Flow Permissions and Context](https://trailhead.salesforce.com/content/learn/modules/flow-implementation-2/grant-flow-permissions-and-context)
- [Section Screen Output Component](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_screencmp_section.htm&release=264.0.0&type=5 "Organize screen components and record fields to give your users a better experience.")
- [Custom Login Flows](https://help.salesforce.com/s/articleView?id=xcloud.security_login_flow.htm&language=en_US)
- [_Trailhead_: Create a Self-Registration Flow for an Experience Cloud Site](https://trailhead.salesforce.com/content/learn/modules/selfregistration-in-a-portal)