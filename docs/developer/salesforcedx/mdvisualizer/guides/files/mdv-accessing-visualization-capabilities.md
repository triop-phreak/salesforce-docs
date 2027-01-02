---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4308b0783ae76ab6bf62c8722c3632b24825d9cb6b822131644fbd9cfddbf830
title: Access Visualization Capabilities
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/mdvisualizer/guides/files/mdv-accessing-visualization-capabilities.md
canonical_url: https://developer.salesforce.com/docs/platform/md-visualizer/guide/mdv-accessing-visualization-capabilities.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 88095ad3a1d3aaa0e25726623c18a704d5e78963aefefbc27dde129e9b5961e8
products:
  - Salesforce Platform
---
# Access Visualization Capabilities

For supported metadata files, use the Metadata Visualizer extension to view a visual representation that helps you interpret raw metadata.

You can access visualizations in multiple ways:

- **From a file tab in VS Code**

  1. In VS Code, open the source file for a metadata component in your DX project that you want to visualize.
  2. Click **Visualize** on the upper-right corner of the Tab Editor.

- **From the context menu**

  1. In the VS Code Explorer pane, right-click on the source file for a metadata component in your DX project and click **Visualize**.

  A split panel opens by default and displays the metadata visualization. Optionally, you can switch to the full-screen view.

  To automatically see visualizations of any metadata source files as soon as you open them, click the Settings icon in the file visualization pane. Then select the check box for the **Auto Load Visualization**.

  If you want to view or hide visualizations for a plugin, click the Settings icon in the file visualization pane. Under **Plugins**, select or clear the corresponding checkbox and then reload the window.

- **From Agentforce Vibes**

  You can use Agentforce Vibes to create or modify a file that contains metadata. The metadata file information appears as a card with a message `Visualization Available`. Click the **Visualize** button on the card to see the metadata visualization for the files.
