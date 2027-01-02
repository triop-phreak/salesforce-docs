---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 24501f90162b27758ed05d19c8459d00e8eba10e064dc879c091c83f933f5858
title: Get Started with Tableau Knowledge
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/online/tableau_knowledge_start.md
canonical_url: https://help.tableau.com/current/online/en-gb/tableau_knowledge_start.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2b40d5bdb760375d82fb59960e3b206edb4da969554b23c49df374bfaae023fc
description: Introduces AI in Tableau features in Tableau Cloud for admins, analysts, and business users with trust layer security.
products:
  - Tableau Cloud
---
[Skip to main content](#main-content)

# Get Started with Tableau Knowledge

Use this guide to get up and running with Tableau Knowledge. The procedures explained in this guide take you through the initial setup steps and explain how to create your first knowledge graph.

**Note:** Tableau Knowledge is currently available in English only.

## Licensing and roles

Tableau Knowledge is available on Tableau Cloud+ and Tableau+.

Your Tableau Cloud site role determines the actions that you can perform:

| Task | Required Tableau Cloud site role |
| --- | --- |
| Create, change or delete a knowledge graph | Tableau Cloud Site Administrator Creator, Tableau Cloud Site Administrator Explorer and Tableau Cloud Creator |
| Query a knowledge graph as a user or through an agent | Tableau Cloud Explorer or Tableau Cloud Viewer |

**Note:** If a user doesn’t have view permissions for a specified asset, it doesn’t appear on their knowledge graph.

## Turn on Tableau Knowledge

Tableau Cloud includes Tableau Knowledge as a feature, but Tableau Cloud hides it until you turn it on.

To turn on Tableau Knowledge:

1. If you do not have a Salesforce org, create one now. For information about setting up a Salesforce org, see [Turn On AI in Your Tableau Cloud Site](https://help.tableau.com/current/online/en-gb/setup_tabAI_site_setting.htm).
2. From Tableau Cloud, click Settings.
3. Locate the AI Settings by Feature section.
4. Find the row that says Tableau Knowledge.
5. In the Actions column (…), click the ellipsis and turn Tableau Knowledge On.
6. At the top of the Settings page, Save your settings.
7. Tableau Knowledge tab appears in the left navigation pane.

## Open the Tableau Knowledge Home page

To open the Tableau Knowledge Home page, click Tableau Knowledge in the left navigation pane. If it is not there, see [Turn on Tableau Knowledge](#turn-on). Tableau Knowledge opens in a new window. To return to Tableau Cloud, click the Return to Tableau Cloud button at the bottom of the page.

## Explore the Tableau Knowledge Home page

When you open the Tableau Knowledge Home page, you see an overview of the health of your graphs. The metrics are relevant _only_ to the selected Knowledge Graph. The dashboard shows no data if you haven’t created or activated a graph yet.

This dashboard has several sections:

1. **Knowledge Graph Selector** – the selector shows up to 5 knowledge graphs. The default knowledge graph is first. Selecting a graph changes the rest of the page to be relevant for the graph selected. Only one knowledge graph can be the default knowledge graph. For more information, see [Default knowledge graph](https://help.tableau.com/current/online/en-gb/tableau_knowledge_about.htm#default-graph).
    
    **Note:** Only the nodes you have permission to view appear in the knowledge graph.
2. **Metrics** – in the metrics section, you find these data points:
    
    - **Context Coverage** – the percentage of entities that have minimum business context for an AI agent to interpret and answer questions about them.
    - **Total Nodes** – the total number of nodes included in the graph.
    - **Relationships** – the total number of edges included in the graph across all nodes in the graph.
    - **Issues** – the number of issues raised for the Knowledge Graph. Use the Tableau Agent for Knowledge for suggestions or the Chat menu to fix these issues and to keep this number as low as possible. For more information, see [Tableau Agent for Knowledge](https://help.tableau.com/current/online/en-gb/tableau_knowledge_about.htm#assistant).
3. **Health Score** – a percentage that indicates how healthy your knowledge graph is. The higher this number is, the better. The system calculates this percentage by averaging the completion rate of each item in the Quality Scorecard section.
4. **Quality Scorecard** – provides a breakdown of the health score. These metrics compose the health score:
    
    - **Certification** – published data sources require review and certification, so they’re trusted. This graph indicates the percentage of certified sources.
    - **Ownership** – every entity type requires an owner. The graph represents the percentage of owned assets.
    - **Descriptions** – when entities have descriptions, agents understand what they are for. This graph represents the percentage of nodes that have descriptions.
    - **Connected Nodes** – orphaned nodes confuse agents, while connected nodes help agents understand relationships between nodes. The graph represents the percentage of connected nodes.
5. **Recommended Actions** – an AI-generated list of suggestions proposed by the Tableau Agent for Knowledge, for improving your knowledge graph performance. Click any of the buttons to view the issue requiring your attention.

## Create your first knowledge graph

1. From the Tableau Knowledge Home page, click Manage Graphs.
2. From the top of the Knowledge Graph page, click \+ Create Graph.
3. Your first step is to select the workbooks to include in the graph. To include a workbook, click the Workbooks tab. Available workbooks appear in the widget. You can also search or filter the results in the widget. To select a workbook, click the tick box.
4. The next step is to select published data sources to include in the graph. To include a source, click the Published Data Sources tab. Available published data sources appear in the widget. You can also search or filter the results in the widget. To select a source, click the tick box.
5. When you’re done selecting, click Continue.
6. In the Graph Name field, give the graph a unique name.
7. Add an optional description.
8. Click Create Graph at the bottom of the page.
9. Refresh the Knowledge Graphs page. Your new knowledge graph appears. Wait until it’s ready. After it’s ready, proceed to the next step: [Set the knowledge graph as default](#set-as-default).

## Set the knowledge graph as default

As you only have one graph created, make the graph your default knowledge graph. For more information, see [Default knowledge graph](https://help.tableau.com/current/online/en-gb/tableau_knowledge_about.htm#default-graph).

Without setting a default knowledge graph, you see an error message. To remove it, set the knowledge graph as default.

To set the knowledge graph as default:

1. From the Tableau Knowledge Home page, click Manage Graphs.
2. The page shows a tile with the knowledge graph that you created.
3. On that tile, click the More menu (3 vertical dots).
4. Select Set as default.
5. Confirm that from the Manage Graphs page, the knowledge graph tile shows a Default icon.

## Navigate around your knowledge graph

The graph and explorer views allow you to navigate the knowledge graph and also to search for a specific node or drill down into the graph and explore individual nodes.

**When in Graph View**

To search for a node:

From the search bar, enter the name of a node. As you type, the search results appear. Click on one, and jump straight to the node.

To zoom in:

From the navigation bar, click the + icon.

To zoom out:

From the navigation bar, click the - icon.

To drill down:

Double-click on a node.

**When in Explorer View**

To explore the graph:

The graph is represented as a vertical tree with each node collapsed. To drill down, expand the relevant node.

To search for a node:

From the search bar, enter the name of a node. As you type, the search results appear. Click on one, and jump straight to the node.

## Add global business preferences

Global business preferences are applicable to the entire knowledge graph. Adding global business preferences allows agents to:

- Understand how data is used across the organisation
- Clarify specific terminology
- Align and explain principles the company works by

You can either build a business preference by creating a single natural language instruction, or you can upload a file with your business preferences. For every preference in the file, Tableau Knowledge generates a business preference.

If you are using a file, adhere to the following guidelines:

- Separate each business preference with a blank line – one preference per paragraph.
- Save the file in any of the supported formats: PDF, DOCX, TXT, MD or CSV.

To add a global business preference:

1. From Tableau Knowledge, click Manage Graphs in the left-side navigation menu.
2. Click the Add + button.
3. Select Add Business Preferences.
4. Choose how you want to proceed. You can either select Add Preference to add a single instruction, or you can select Upload File to upload a preferences file.
5. If you chose Add Preference, fill in the fields as follows:
    
    1. Title – you can give the business preference a title for easier identification.
    2. Scope – this field cannot be changed. It should say “All entities” (global)
    3. Preference – add instructions for the agent. For example, “When asking about Revenue, always sum the TOTAL\_AMOUNT.”
    
    Save your preferences.
6. If you chose “Upload a Document”:
    
    1. Drag and drop a file into the upload window or use the Browse button to locate your file.
    2. Fill in the fields as follows:
        
        1. Title – you can give the business preference a title for easier identification.
        2. Scope – do not change; it should say “All entities” (global)
    
    Save your preferences.

## Connect your knowledge graph to Tableau Model Context Protocol (MCP)

Connecting your knowledge graph to the Tableau MCP server enables Tableau Agent and other agents to query your knowledge graph. To get started with a Tableau MCP server, read the [Getting Started](https://tableau.github.io/tableau-mcp/docs/getting-started) guide.

## Learn more

When you are on the Home page, click the Start Tour button, which opens a Screen tour of all the menu elements and provides contextual help for Tableau Knowledge pages.

## See also

- [About Tableau Knowledge](https://help.tableau.com/current/online/en-gb/tableau_knowledge_about.htm)
- [Tableau Cloud Help](https://help.tableau.com/current/online/en-gb/tableau-online-home.htm)
- [Tableau Cloud: Tableau MCP Server](https://tableau.github.io/tableau-mcp/docs/intro)
- [Salesforce Help: Tableau](https://help.salesforce.com/s/articleView?id=analytics.tableau.htm&type=5)