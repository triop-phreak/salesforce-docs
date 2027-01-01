---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2a547e0cd66d113773d81455bb8737b301011e69ff7fe27c9c27b38afacf1829
title: Key Benefits of Tableau Next Data Apps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_data_apps_benefits.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_data_apps_benefits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 68b40b68e3b392a37acecc937061eb3f2ec0b001b6d61d552a515aeb9aab3973
description: Learn about the key benefits of Tableau Next Data Apps, how they differ from dashboards, and how you can build and publish interactive data apps using an AI client.
products:
  - Tableau Next
release: "264"
---
# Key Benefits of Tableau Next Data Apps

Learn about the key benefits of Tableau Next Data Apps, how they differ from dashboards, and how you can build and publish interactive data apps using an AI client.

## How Tableau Next Data Apps Help You

Tableau Next Data Apps combine the flexibility of AI-generated code for data applications with connected data, runtime queries, governed access, and built-in verification.

- **Connected data:** Tableau Next Data Apps can query and use Tableau semantic data models, Data 360 data lake objects and data model objects, and Salesforce objects. Semantic models provide shared business definitions and relationships for consistent analysis.
- **Fresh data:** Tableau Next Data Apps query data when they run, so results reflect the data available in the source rather than a static copy stored in the generated app code.
- **Governed access:** Tableau Next Data Apps respect each viewer’s row-level, field-level, and object-level access. People who open the same app see only the data they’re permitted to access.
- **Built-in data verification:** You can review generated queries, query results, and sample data rows behind charts and key performance indicators (KPIs). Verification is available while you preview a Tableau Next Data App and after you publish it.
- **Link to Salesforce pages in the same org:** Add buttons or links to Salesforce records, object pages, list views, reports, dashboards, Setup pages, and Visualforce pages. When a page loads, Lightning enforces access permissions so users can view only pages they have permission to access. For example, you can display an account name as a link that opens the corresponding account record.
- **Hosting and sharing:** Tableau Next hosts your published Tableau Next Data Apps and lets you share them with users and groups. Sharing an app in Slack lets your team interact with it while discussing insights.
- **Embedding in Salesforce:** Embed published Tableau Next Data Apps on Salesforce Home and record pages with Lightning App Builder so users can explore data where they work.
- **Deploy data apps from sandbox to production:** Builders can create and share data apps in a sandbox org. Admins can review the apps and use Metadata API to deploy selected apps to a production org.

## How Tableau Next Data Apps Differ from Dashboards

Tableau Next Data Apps give you more freedom over layout, interactions, navigation, and visualizations. You create and edit them by describing your requirements to an AI client, including what data to show, how to present it, and how people interact with it.

Tableau Next dashboards provide a canvas for common analysis patterns and recurring workflows. You create and edit them with Tableau’s native drag-and-drop tools.

## How Building a Tableau Next Data App Works

Your Salesforce administrator activates the Headless 360 MCP Server in your Salesforce org. Your AI client uses this server to access the tools for building and publishing data apps.

After you connect your AI client to the MCP server, you describe the business questions you want to answer, the data to use, and the charts and interactions to include. The AI client generates a preview of your Tableau Next Data App. You can review its layout and components, verify the data behind its results, and request revisions through conversation until it meets your requirements.

When you’re ready to share the Tableau Next Data App, the AI client publishes it to a Tableau Next workspace at your request. The published app queries data through the Tableau Next Data SDK. At runtime, the SDK applies row-level security and field-level security based on the viewer’s identity and permissions. Viewers interact with the published Tableau Next Data App without using the AI client that created it.

If you build a Tableau Next Data App in a sandbox, you can use the Metadata API to deploy it to your production org. For deployment steps, see [Use CLI to Deploy Tableau Next Assets from Sandbox to Production](https://developer.salesforce.com/docs/analytics/tableau-next-isv-dev/guide/tn-deploy-assets-using-cli.html).