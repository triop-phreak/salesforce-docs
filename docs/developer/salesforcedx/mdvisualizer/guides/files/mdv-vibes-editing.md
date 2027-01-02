---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 811180a9a652e9579ad6c83c28663443d3bcbd34fba1bf724005d7199ea61e89
title: Edit Metadata Through Visualizations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/mdvisualizer/guides/files/mdv-vibes-editing.md
canonical_url: https://developer.salesforce.com/docs/platform/md-visualizer/guide/mdv-vibes-editing.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c574ddf52b054fd073a5a70f78f728423cf015b9b23e4610762d0d3395720e19
products:
  - Salesforce Platform
---
# Edit Metadata Through Visualizations

When you visualize metadata such as a data model, an agent, a flow, or a permission set, you can select one or more elements on the canvas and use Agentforce Vibes to edit the metadata. Agentforce Vibes automatically picks up your selection and its context, so you only need to describe the change you want.

Agentforce Vibes asks you to confirm before it makes any change, so you stay in control. It also finds dependencies across your project that the change affects and updates the related metadata. This keeps your changes consistent and helps prevent deployment failures caused by missed dependencies.

## Prerequisites

Your org needs the Agentforce Vibes entitlement. Without it, you can’t assign the Agentforce Platform Developer and Admin permission set license.

Before you edit metadata through a visualization, complete these tasks in your Salesforce org.

- Enable Einstein. From Setup, in the Quick Find box, enter `Einstein Setup`, and then select **Einstein Setup**.
- Enable Agentforce Vibes. From Setup, in the Quick Find box, enter `Agentforce Vibes Extension`, and then select **Agentforce Vibes Extension**.
- Assign the Agentforce Platform Developer and Admin permission set license to each user who edits metadata through visualizations.
- Assign the Agentforce Developer and Admin Tools permission set to each of those users.

## Edit Elements on the Canvas

1. Open a metadata file in the visualizer. For more information, see [Access Visualization Capabilities](https://developer.salesforce.com/docs/platform/md-visualizer/guide/mdv-accessing-visualization-capabilities.md).
2. In the top-right corner of the canvas, click **Select to Edit**.
3. Select the elements that you want to change.

   - To select one element, click it. To deselect it, click it again.
   - To select several elements, click and drag a selection box around them.

   The canvas highlights elements that you can select when you hover over them. Each selected element is outlined, and the Edit Element popup shows how many elements you selected.

   **Tip:** To move the Edit Element popup, drag it to another position in the workspace.

4. In the prompt box, enter your instruction in plain language. For example:
   > Add a new element after this element named "Update Content". This adds a step to the flow where the requester can update the content before it is resubmitted for review.
5. Click **Send to Agent**. Your request opens in the Agentforce Vibes chat panel.
6. In the chat panel, review the proposed edit, and then click **Run**. To stop the edit, click **Cancel**.
7. Answer any questions Agentforce Vibes asks.

   After the agent applies the changes, the visualization refreshes.

8. To refine the result, enter more prompts.
