---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b0bf361983b57baaf69002bf8176dd7bd19c4e476bccd23aef09daf803e609da
title: Build an App or Agent in Builder Central
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/builder_central_build_first_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.builder_central_build_first_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 805c8aa7299b52d7ab48776c67439b5782001fcef13794741d984d58bf4e5114
description: Here's the fastest way to see how Builder Central works. Follow these steps to build, preview, test, and deploy your first app or agent.
products:
  - Platform
release: "264"
---
# Build an App or Agent in Builder Central

Here's the fastest way to see how Builder Central works. Follow these steps to build, preview, test, and deploy your first app or agent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Partner Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4161e76">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4161e76 ">To turn on Builder Central</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4161e76 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4161e76 ">To build apps in Builder Central</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4161e76 ">Access Builder Central</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4161e76 ">To assign the Access Builder Central permission to others</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4161e76 ">Assign Permission Sets, or Manage Users</td>

          </tr>
        </tbody>
      </table>

1. Open Builder Central and start by typing what you want to build, or start from one of the starter prompts and edit it before you send it.
2. Describe what you want.
    
    For example, enter "Create a self-service customer support portal with an embedded agent that helps users troubleshoot issues using our knowledge base. Make it look modern, with our brand colors."
3. Review the project details.
4. Confirm the objects and behavior that the agent proposes, and ask for any changes in the chat before you tell it to go ahead and start building.
    
    The agent builds the app, and you can follow along. Use the Design view to see the app's interface as it comes together, and use visualizers to review the metadata that the agent generates, such as data models, flows, permission sets, agents, and so on.
5. To change something, describe an edit in the chat, or select one or more elements in a visualization of a data model, an agent, a flow, a Lightning page, or a permission set.
    
    For example, ask the agent to rename a field to Contact Email. To fine-tune the appearance of an element in the app, select it in the Design view and use the property panel.
6. Validate your app and other metadata by selecting **Preview (Beta)** to deploy your app and other metadata to a preview org, a temporary copy of your sandbox.
    
    Your sandbox doesn't change.
7. Publish and deploy your app by selecting **Publish** to make it live in your source org.
8. Ask the agent to deploy the app, or use the Publish menu.
9. Select or connect your target sandbox or production org, review the list of changes, and deploy.
10. When the deployment finishes, open the target org and test your app.

That's the fast path. To understand each phase in more depth, from describing your app to deploying it, see [Build an App: The Lifecycle](https://help.salesforce.com/s/articleView?id=platform.builder_central_app_lifecycle.htm&release=264.0.0&type=5 "Every Builder Central build follows the same general flow, whatever you're building. This flow describes the phases in a build from start to finish.").

#### See Also

- [Builder Central Best Practices](https://help.salesforce.com/s/articleView?id=platform.builder_central_describe_app_best_practices.htm&release=264.0.0&type=5 "Get better results from Builder Central: describe what you want clearly, keep your data private, and refine effectively when a result isn't what you want.")
- [Build an App: The Lifecycle](https://help.salesforce.com/s/articleView?id=platform.builder_central_app_lifecycle.htm&release=264.0.0&type=5 "Every Builder Central build follows the same general flow, whatever you're building. This flow describes the phases in a build from start to finish.")
- [Edit Metadata Through Visualizations in Builder Central](https://help.salesforce.com/s/articleView?id=platform.builder_central_edit_metadata_visualizations.htm&release=264.0.0&type=5 "In Builder Central, when you visualize metadata such as a data model, an agent, a flow, or a permission set, you can select one or more elements in the visualization and ask the agent to edit or explain them. For example, ask the agent to rename it or ask what a field is used for.")
- [Refine and Edit Your Builder Central App](https://help.salesforce.com/s/articleView?id=platform.builder_central_refine_edit_app.htm&release=264.0.0&type=5 "After the agent creates your app, you can refine it in Builder Central without starting over. Describe the changes that you want in the chat or use the visual editing features to adjust elements directly on the design canvas.")
- [Starter Prompts to Try in Builder Central](https://help.salesforce.com/s/articleView?id=platform.builder_central_starter_prompts.htm&release=264.0.0&type=5 "For concrete starting points, try one of these prompts, and then adapt it to your needs.")
- [What You Need Before You Build](https://help.salesforce.com/s/articleView?id=platform.builder_central_what_to_bring.htm&release=264.0.0&type=5 "Builder Central builds for you, but the best results come from the context you provide. This context is optional, and you don't need it all up front. You share most of it as you describe and refine your app, not in your first prompt.")