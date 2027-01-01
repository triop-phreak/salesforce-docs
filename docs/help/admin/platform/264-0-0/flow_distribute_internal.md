---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fd314cfedf6c3a8dbf29c40e6929c7ab99ea42851047b2a925a1976a8e35343e
title: Distribute Flows to Users in Your Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_distribute_internal.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_distribute_internal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fe789c324e6f16da2d80ffb7f263f57dea2678b141ec284db34bb7c91c2147a7
description: Enable your internal users to run your flow through a custom action, the flow URL, a Lightning page, a Visualforce page, or a custom Aura component.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Distribute Flows to Users in Your Org

Enable your internal users to run your flow through a custom action, the flow URL, a Lightning page, a Visualforce page, or a custom Aura component.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

- **[Start a Flow with a Button](https://help.salesforce.com/s/articleView?id=platform.automate_flow_distribute_internal_url_button.htm&release=264.0.0&type=5)**  
    There are different ways to start a flow from a button. The type of button determines the type of flow you can start, where users can see the button, what variable values you can send into the flow.
- **[Embed a Screen Flow in a Lightning Page](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_internal_lab.htm&release=264.0.0&type=5)**  
    To easily distribute a screen flow to Lightning Experience or Salesforce app users, embed it in a Lightning page.
- **[Add a Flow Link to a Record Page](https://help.salesforce.com/s/articleView?id=platform.automate_flow_distribute_internal_url_link.htm&release=264.0.0&type=5)**  
    Add a custom link to a record page that starts an active screen flow or autolaunched flow. Use the flow's web address (URL) to set up the link.
- **[Add a Flow to the Actions & Recommendations Component](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_internal_guided_action_list.htm&release=264.0.0&type=5)**  
    Want to use your flow to guide users through complex business processes in Lightning console or standard navigation apps? Associate the flow with records by using a process to create a RecordAction object, or by creating an Actions & Recommendations deployment. Then add the Actions & Recommendations component to your Lightning pages using the Lightning App Builder.
- **[Embed a Screen Flow in a Navigation Tab in Your Org](https://help.salesforce.com/s/articleView?id=platform.automate_flow_distribute_internal_url_web_tab.htm&release=264.0.0&type=5)**  
    Add an active screen flow to a navigation tab in your org, using the flow's web address (URL). Users can open the tab and then run the screen flow from there.
- **[Add a Flow to a Utility Bar](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_internal_utilitybar.htm&release=264.0.0&type=5)**  
    Want your flow to be accessible from any page in your app? Add it to the utility bar in your Lightning app. The utility bar gives your users quick access to commonly used tools.
- **[Distribute a Flow by Sharing Its URL](https://help.salesforce.com/s/articleView?id=platform.automate_flow_distribute_internal_url_url.htm&release=264.0.0&type=5)**  
    Distribute your screen flow or autolaunched flow by sharing its web address (URL).
- **[Additional Options for Launching a Flow Using its URL](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_internal_url.htm&release=264.0.0&type=5)**  
    If you're using your flow’s web address (URL) to share your flow, you can customize what happens when the flow ends, and you can send variable values to the flow in the URL.
- **[Embed a Flow in a Custom Aura Component](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_internal_lc.htm&release=264.0.0&type=5)**  
    To customize how your flow gets and receives data, add it to a custom Aura component. Then distribute that component through a custom action, Lightning tab, or Lightning page.
- **[Embed a Flow in a Visualforce Page](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_internal_vf.htm&release=264.0.0&type=5)**  
    To customize your flow’s look and feel for internal users, add the flow to a Visualforce page. Then distribute that page through a Visualforce tab, custom button, or custom link.
- **[Prepare Your Org for Paused Flow Interviews](https://help.salesforce.com/s/articleView?id=platform.flow_pause_prep.htm&release=264.0.0&type=5)**  
    A flow interview is a running instance of a flow. Not every flow interview can be completed in one go. Add the Pause button to your flows, so that users can pause flow interviews for later. Update the sharing model for flow interviews, so that other users can resume a paused interviews. And make it easy for users to resume interviews by adding a component to their Home page.