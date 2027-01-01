---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1a20e589decf88ed289b51068a7bb7915bf16458048e28ce00201c8739d3df5a
title: Flow Management Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_considerations_manage.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_considerations_manage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1b087e5a22fdc11f212e1d59a4fb4a497e99fda9736bfa0695b341e00bf42ad7
description: Before you view, activate, delete, or deploy flows, review these considerations.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Flow Management Considerations

Before you view, activate, delete, or deploy flows, review these considerations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

## Viewing Flows

In Lightning Experience, the Flows page in Setup shows flows in the All Flows list view. If you set that list view to **Only I can see this list view**, other users see no flows and no list views on the Flows page in Setup. You can still see flows in the list view that you own. To restore access for other users, set the All Flows list view to **All users can see this list view**. This setting applies to the Flows page in Setup, not to the All Flows list view in the Automation Lightning App.

## Activating Flows

When you activate a new version of a flow, Salesforce deactivates the previously activated version (if one exists). Any running flow interview continues to run with the flow version it started with.

Form-triggered flows and segment-triggered flows stop working when you deactivate the user who activated them.

These flow types continue to run even if you deactivate the user who activated them:

- Autolaunched Flow (No Trigger), including one started from a custom button
- Record-Triggered Flow
- Screen Flow
- Schedule-Triggered Flow

## Deleting Flows

To delete an active flow version, first deactivate it. Paused interviews don't prevent you from deactivating a flow version, but you can't delete a flow version that has paused interviews. Wait for the interviews to finish or delete them. Delete an inactive flow version only if it doesn't have paused interviews. Flows installed from packages have additional deletion restrictions.

## Flow Type

If a flow has versions with different types, the active (or latest) version determines the flow type.

## Deploying Flows

In production orgs, to deploy a new active version of a flow by using change sets or Metadata API, turn on **Deploy processes and flows as active** in Process Automation Settings. This setting applies to processes and autolaunched flows. Before deployment, meet the org's flow test coverage requirement. At least one Apex test must cover the flow test coverage percentage of the active processes and autolaunched flows. The flow test coverage requirement doesn't apply to flows with screens. The setting doesn't appear in non-production orgs, such as scratch, sandbox, and Developer Edition orgs, because you can always deploy a new active version in those orgs.

#### See Also

- [Deploy Processes and Flows as Active](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_deploy_active.htm&release=264.0.0&type=5 "By default, processes and flows that are active in a sandbox or non-production org are deployed to a production org as inactive. After deployment, manually reactivate the new versions. In production orgs, you can enable the setting to deploy a new active version of a process or flow via change sets or Metadata API. If you use a continuous integration and continuous delivery model to deploy metadata changes, enable the option to deploy processes and flows as active.")
- [Flow Limits and Considerations](https://help.salesforce.com/s/articleView?id=platform.flow_considerations.htm&release=264.0.0&type=5 "When designing, managing, and running flows, consider the permissions, use limits, and data issues.")