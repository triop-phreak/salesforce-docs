---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5d6cf38c3e61e163a6d84f1e05346a83000f33052d7b0f80bfeec5b65512b4c0
title: Aura Component Runtime Considerations for Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_considerations_salesforce_features_lc_runtime.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_considerations_salesforce_features_lc_runtime.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b4ae3c09bf5fde70c907c8911cc0932c95966d387b12c015b20dcd318c904cd0
description: Aura components in running flows can behave differently than expected. Review Aura component behavior by distribution method before deployment.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Aura Component Runtime Considerations for Flows

Aura components in running flows can behave differently than expected. Review Aura component behavior by distribution method before deployment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

The flow runtime app that's used for some distribution methods doesn't include all the necessary resources from the Lightning Component framework. When a flow is run from Flow Builder or a direct flow URL (https://_yourDomain_.my.salesforce.com/flow/_MyFlowName_), `force` and `lightning` events aren’t handled.

To verify the behavior of your Aura components, test your flow in a way that handles `force` and `lightning` events, such as `force:showToast`. You can also add the appropriate event handlers directly to your component.

 
| Distribution Method | Handles `force` and `lightning` Events |
| --- | --- |
| Direct flow URL | No |
| Run and Debug buttons in Flow Builder | No |
| Run links on flow detail pages and list views | No |
| Web tab | No |
| Custom button or link | No |
| Lightning page | Yes |
| Experience Builder site page | Depends on the site. Aura sites can handle all flows. LWR sites have limitations, including not being able to run flows that use Aura components. |
| Flow action | Yes |
| Utility bar | Yes |
| `flow:interview` Visualforce component | No |
| `lightning:flow` Aura component | Depends on where you embed the component or whether your component includes the appropriate event handlers |