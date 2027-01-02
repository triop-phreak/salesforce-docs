---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cf8294a8941315ecbac1de491d706730725c4182e58ebd37464d6f4ca39d90d0
title: Explore your Dashboards with Tableau Agent
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/public/desktop/dashboard-narratives.md
canonical_url: https://help.tableau.com/current/public/desktop/en-us/dashboard-narratives.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fd37d79b46d879ed2eadd27623ec33a55e97ef19c35a8b063d590453ca78be0e
description: Create AI-generated dashboard narratives and insights with Tableau Agent.
products:
  - Tableau Cloud
  - Tableau Server
---
[Skip to main content](#main-content)

# Explore your Dashboards with Tableau Agent

> [!TIP]
> 
> **Note**: This topic describes Tableau Agent in Tableau Desktop dashboard authoring, where you open the agent from the toolbar or Calculation editor while you author. If you’re using **Tableau Studio in Tableau Desktop**, which adds a chat-first start page, and Tableau Skills, see [Use Tableau Agent for Tableau Studio](https://help.tableau.com/current/pro/desktop/en-us/tableau-studio-agent.htm) instead.

Tableau Agent in Dashboards is an AI assistant that can help business users:

- Get a summary of what the dashboard is about
- Get insights about the vizzes in the dashboard
- Ask deep-dive questions using natural language

As a dashboard author you can turn each capability on or off at the dashboard level. You can also configure the dashboard insights to include or exclude certain worksheets, or focus on only certain types of insights.

At this time, Tableau Agent in Dashboards can't help you build a dashboard. Tableau Agent in Authoring can help you build charts, views and calculations. For more information, see [Explore Your Data With Tableau Agent](https://help.tableau.com/current/online/en-us/web_author_einstein.htm).

## Getting started

Before you can start using Tableau Agent in Dashboards, there are a few things to set up.

### General requirements

- Make sure your data sources and workbooks are optimized for AI consumption. For more information see [Tableau Agent Best Practices](https://help.tableau.com/current/online/en-us/web_author_einstein_best_practice.htm).
- Turn on Tableau Agent in Dashboards for your site.
    
    - **Tableau Cloud**: Requires Tableau Cloud+, Tableau+, or a Tableau Cloud trial site. For more information, see [Turn on AI for Tableau in Your Cloud Site](https://help.tableau.com/current/online/en-us/setup_tabAI_site_setting.htm).
    - **Tableau Server** (version 2026.3 and later): Currently in Beta. Requires you to opt in and have Tableau Server+. For more information, see [Turn on AI in Your Tableau Server Site](https://help.tableau.com/current/server/en-us/sites_gai_server.htm).
- Grant the AI Access and Full Data Query workbook permissions for your dashboard users. For more information, see [Prerequisites](https://help.tableau.com/current/pro/desktop/en-us/dashboard_narratives_overview.htm#prerequisites).

### Dashboard consumer requirements

To access Tableau Agent in Dashboards as a user consuming a dashboard, the following must be true:

- You must be on a dashboard. Tableau Agent in Dashboards capabilities aren't available on worksheets or stories.
- You must be signed into a Tableau Cloud site with Tableau Cloud+, Tableau+, a Tableau Cloud Trial site, or a Tableau Server site (version 2026.3 or later) with Tableau Server+. Tableau Agent in Dashboards must be turned on.
- You must have the AI Access and Full Data Query permissions on each workbook where you want to use Tableau Agent in Dashboards. In Tableau Cloud (version, starting in version 2026.3.1 and later) and in Tableau Server (version 2026.3.1 and later), if you open a dashboard and don’t have access, you can request it (if enabled by your administrator). An email will be sent directly to the workbook author to grant you access.
- The dashboard must include at least one visualization and that viz can't be empty.

**Note**: Each capability (Dashboard Overview, Dashboard Insights, and Dashboard Q&A) can be turned on or off by the dashboard author. Which capabilities are turned on determines what you have access to on your dashboard.

## Dashboard consumers

As a dashboard consumer use these capabilities to get a summary about your dashboards, get insights, and dive deeper into the data by asking your own questions.

### Dashboard Overview

The Dashboard Overview capability helps you understand what the dashboard is about. At its core, this feature answers the question "is this dashboard what I need for my analytical question?".

In general, this feature is more useful for new users to a dashboard, or those looking for a high-level summary about what it contains. The summary may change whenever the underlying data refreshes.

![A Tableau dashboard with Tableau Agent open and showing a dashboard summary](/tableau/current/en-us/public/desktop/en-us/Img/tab_gai_dashboard_overview_264.1.png)

#### Get Dashboard Overview

1. In a dashboard, click the Tableau Agent ![Tableau Agent icon.](/tableau/current/en-us/public/desktop/en-us/Img/tab_gai_desktop_agent_icon.png) icon to open the Tableau Agent pane, then click Got It.
2. In that Tableau Agent pane, select Get Dashboard Overview. Starting in version 2026.3.1, you can ask for an overview by typing in the text box or ask follow up questions (version 2026.3.2 and later).
    
    ![Tableau Agent Welcome screen for dashboard consumers.](/tableau/current/en-us/public/desktop/en-us/Img/tab_gai_dashboards_consumer_welcome_screen_264.1.png)
3. To refresh your dashboard overview, in the text box, click the + button, then select Get Dashboard Overview from the Actions menu or ask for a new overview by typing in the text box.
    
    ![Tableau Agent pane showing the Actions menu.](/tableau/current/en-us/public/desktop/en-us/Img/tab_gai_dashboard_actions_menu_264.1.png)

### Dashboard Insights

Dashboard Insights helps you understand the analysis on a dashboard. This feature looks at the specific vizzes in the dashboard and provides natural language insights from the data, viz-by viz. Dashboard Insights is useful for those looking for a deeper understanding of the analytical story in the dashboard. Insights may change whenever the underlying data refreshes.

**Note**: Dashboard Insights only has access to the data that's used in the dashboard (what's available when you download the dashboard). Any unused fields in your data source aren't accessible by Tableau Agent and aren't included in the insights it creates

![A Dashboard With Tableau Agent open showing a list of insights.](/tableau/current/en-us/public/desktop/en-us/Img/tab_gai_dashboard_insights_264.1.png)

#### Get Dashboard Insights

1. If opening the Tableau Agent pane for the first time, in a dashboard, click the Tableau Agent ![Tableau Agent icon.](/tableau/current/en-us/public/desktop/en-us/Img/tab_gai_desktop_agent_icon.png) icon. Then click Got It.
2. Select Get Dashboard Insights. Starting in version 2026.3.1, you can ask for insights by typing in the text box or ask follow up questions (version 2026.3.2 and later).
    
    ![Tableau Agent Welcome screen for dashboard consumers.](/tableau/current/en-us/public/desktop/en-us/Img/tab_gai_dashboards_consumer_welcome_screen_264.1.png)
3. If you are on an existing dashboard, and already requested a Dashboard Overview, do one of the following:
    
    - Click the + button, then select Get Dashboard Insights from the Actions menu.
    - Ask for dashboard insights by typing in the text box.
        
        ![Tableau Agent pane showing the Actions menu.](/tableau/current/en-us/public/desktop/en-us/Img/tab_gai_dashboard_actions_menu_264.1.png)

### Dashboard Q&A

Dashboard Q&A lets you dive deeper into the data on your dashboard as well as the underlying data source. Using the text box you can ask questions about your data using natural language.

#### Supported question types

There are several main actions available to Tableau Agent to support user requests and questions, including:

- **Slice and dice with dimensions**: "Show me the breakdown of admissions to the emergency department by speciality and triage severity."
- **Filter on dimensions or measures**: "How many of those visits were for patients under 18 who ended up admitted?"
- **Work with dates**: "What was the average wait time during the first week of June 2025?"
- **Compare multiple measures and dimensions**: "By location, how did our CSAT scores compare with our wait times for May, June, and July this year vs last year?"
- **Get data-backed hypotheses of why something happened**: "What impacted the improved CSAT scores at Meadowbrook in May?"
- **Drill down into details**: "How many of the high CSAT scores were from shifts when a therapy dog was present?"

Avoid asking about general knowledge or factors outside the dashboard. For example, Tableau Agent wouldn't be able to accurately answer "Are my profits impacted by the stock market?" unless you have stock data in your data source.

![A Tableau dashboard with tableau Agent open and showing text and table results in response to a question about the data.](/tableau/current/en-us/public/desktop/en-us/Img/tab_gai_dashboard_Q_A_264.1.png)

#### Data value sampling

To improve responses, Tableau Agent needs to understand not only your data set’s field names, but also the specific text values contained within those fields. Starting in version 2026.3.1, when you launch Tableau Agent, it will automatically sample your data.

**How sampling works**

1. **Automatic background scanning**: When you open Tableau Agent in a dashboard session, Tableau Agent starts sampling text fields in the background. After they are sampled, data values are cached and reused for subsequent sessions to optimize performance, automatically re-scanning after 24 hours.
2. **Status notifications**: Tableau Agent displays an in-line indicator while scanning is actively in progress. After it’s complete, this indicator dismisses automatically.
3. **Immediate interaction**: You don’t need to wait for sampling to finish before asking a question. However, if you wait until the scanning is complete, responses may be improved.

**What data is sampled?**

- **Text dimensions**: Up to 50 categorical/text dimensions per data source, keeping the most relevant fields first.
- **Value limit**: Up to 100 distinct sample values per text field.
- **Excluded fields**: Hidden fields, ID/key columns (for example: fields ending in \_id or \_uuid), fields ending in \_key, numeric measures, and dates.
- **Relevance**: Prioritize fields used in the current dashboard’s filters and visualizations
- **Security & row-level security (RLS)**: Sampling runs strictly under your active user credentials, ensuring RLS is preserved. Unauthorized values are never sampled or exposed.

#### Filters

Starting in version 2026.3, Tableau Agent may suggest relevant dashboard filters, in the form of a Filter chip, as additional context when you ask a question in the text box.

**What's included in a Filter chip**:

- **Included**: Filters with a visible control on the dashboard (including parameter controls that impact or drive a viz filter) or filters shared across dashboard sheets.
- **Excluded**: Viz-local filters without a visible UI control or cross-sheet sharing. However viz-local filters are still passed in the background as context to the AI engine.

**Note**: Tableau Agent uses all filters included in the dashboard when creating dashboard overviews or insights.

![Tableau Agent in dashboards filter chip explaining which filters are used by Tableau Agent.](/tableau/current/en-us/public/desktop/en-us/Img/tab_gai_dashboard_qa_filter_chip_264.6.png)

- In the text box, click on the Filter chip to see the list of filters that are included.
- You can override dashboard context filters if your question is referencing a field for that specific viz.
- Filter context is captured from a snapshot of the workbook state when your question is submitted, not updated live. If you change a filter after asking a question, but before getting an answer, the answer reflects the filter state at submission time, and the chip should indicate that.
- Click the X on the Filter chip if you don’t want to include these filters as context for your request.

#### Ask questions about your data

1. If opening the Tableau Agent pane for the first time, in a dashboard, click the Tableau Agent ![Tableau Agent icon.](/tableau/current/en-us/public/desktop/en-us/Img/tab_gai_desktop_agent_icon.png) icon. Then click Got It.
2. In the text box, type your question using natural language.
    
    **Note**: Dashboard Q&A requires you to have both the AI Access and Full Data Query permissions to use this capability. Starting in version 2026.3.1(Tableau Cloud and Tableau Server), if enabled by your administrator, you can request access directly in the Tableau Agent pane. An email will automatically be sent to your workbook author to grant you access. For more information, see [Permissions](https://help.tableau.com/current/online/en-us/permissions.htm#DashboardAgent).

Tableau Agent will return a response in a table format or even a viz (version 2026.3 and later) that you can hover over to view tooltips for the marks.

![Tableau Agent pane showing a visualization in the response window.](/tableau/current/en-us/public/desktop/en-us/Img/tab_gai_dashboard_qa_viz_response_264.1.png)

- Use the pop out ![Tableau Agent pane popout icon.](/tableau/current/en-us/public/desktop/en-us/Img/tab_gai_dashboard_qa_popout_icon.png) option (version 2026.3 and later) at the top of the Tableau Agent pane to pop out the pane into a floating window.
    
    ![Tableau Agent pane shown as popped out of the pane into a floating window.](/tableau/current/en-us/public/desktop/en-us/Img/tab_gai_dashboard_qa_popout.png)
- If the response is taking too long, you can click the Stop request option (version 2026.3 and later) in the text box and try your question again.
    
    ![Tableau Agent pane showing the Stop request option in the text box.](/tableau/current/en-us/public/desktop/en-us/Img/tab_gai_dashboard_qa_stop_request.png)
- If the response is incorrect and you want to troubleshoot the response, you can copy the technical details to send to your administrator. For more information, see [Troubleshoot Tableau Agent results](#Troubleshoot-results).

## Dashboard authors

**Tip**: To get the best results from Tableau Agent, make sure your data is optimized for LLM consumption. See [Improve response quality for Dashboard Q&A](#improve_response) and [Tableau Agent Best Practices](https://help.tableau.com/current/online/en-us/web_author_einstein_best_practice.htm).

As a dashboard author, Tableau Agent must be used on an existing dashboard, it can't help you build a dashboard. To access Tableau Agent in Dashboards, navigate to a dashboard tab in the authoring environment of a workbook and click the Tableau Agent ![Tableau Agent icon.](/tableau/current/en-us/public/desktop/en-us/Img/tab_gai_desktop_agent_icon.png) icon in the toolbar. This opens the pane. Accept the disclaimer to continue.

With the Tableau Agent pane open on a dashboard, you have multiple options. You can:

- Click a button to see the dashboard overview or insights
- Ask for an overview or insights (version 2026.3.1 and later) or ask questions about your data using the text box
- Configure the Tableau Agent settings

### Turn on Tableau Agent in Dashboards for consumers

To allow your dashboard users to access the Dashboard Overview, Dashboard Insights, and Dashboard Q&A capabilities, you must grant them AI Access and Full Data Query permissions. By granting these permissions to your users, all capabilities are turned on by default and available on the dashboard.

Starting in version 2026.3.1 (Tableau Cloud and Tableau Server), if enabled by the administrator, users can also request access directly in the Tableau Agent pane. When they click the Request Access button, an email is automatically sent to the Dashboard Author if this option is configured for your site. For more information, see [Let users request permissions to access Tableau Agent in Dashboards](https://help.tableau.com/current/online/en-us/setup_tabAI_site_setting.htm#request_permissions) (Tableau Cloud) or [Let users request permissions to access Tableau Agent in Dashboards](https://help.tableau.com/current/server/en-us/sites_gai_server.htm#let-users-request-permissions-to-access-tableau-agent-in-dashboards) (Tableau Server).

You can customize Tableau Agent capabilities per dashboard, turning each on and off as needed.

1. In a dashboard, in authoring mode, click the Tableau Agent ![Tableau Agent icon.](/tableau/current/en-us/public/desktop/en-us/Img/tab_gai_desktop_agent_icon.png) icon to open Tableau Agent. If this is the first time opening the pane, click Got it.
2. At the bottom of the Tableau Agent pane, click Configure Settings.
    
    ![Tableau Agent pane showing the welcome message and two buttons to Get Dashboard Overivew and Get Dashboard Insights.](/tableau/current/en-us/public/desktop/en-us/Img/tab_gai_dashboard_welcome_screen_auth_264.1.png)
3. For each capability, select the toggle button next to Show on this dashboard.
    
    ![Tableau Agent Configure Settings pane when opened from a dashboard.](/tableau/current/en-us/public/desktop/en-us/Img/tab_gai_dashboard_configure_settings_264.1.png)

### Improve response quality for Dashboard Q&A

_Supported in Tableau Cloud (Tableau Cloud+ or Tableau+) version 2026.2.6 and later and Tableau Server version 2026.3.1 and later_

To help Tableau Agent provide more accurate, organization-specific answers during Dashboard Q&A, you can configure business preferences to curate data source metadata available to the agent.

Business preferences allow you to provide rules, instructions, or default behaviors to help Tableau Agent answer business-specific questions about your data sources (such as "products are in stock when quantity\_on\_hand is positive" or "default year to fiscal year"). Business preferences explain how a business uses data.

Business preferences apply at the workbook level. When you upload business preferences to a workbook, Tableau Agent will refer to the business preferences document for any dashboard associated with that workbook. Business preferences are currently supported in English (en\_US) only.

**Note**: Starting in Tableau Cloud version 2026.3.1 and Tableau Server version 2026.3.1, you can upload, view errors, and edit workbook level business preferences directly in your workbook.

#### Business Preference levels

Starting in Tableau Cloud version 2026.3, Tableau Agent in Dashboards can integrate with Tableau Knowledge to ingest global business preferences. Global business preferences apply to all nodes in a knowledge graph.

Tableau Knowledge is an enterprise knowledge management solution that helps AI agents understand your organization's data and business context by connecting Tableau Cloud content and business knowledge into live knowledge graphs. For more information see [About Tableau Knowledge](https://help.tableau.com/current/online/en-us/tableau_knowledge_about.htm).

**Note**: To enable Tableau Agent in Dashboards to ingest global business preferences defined in Tableau Knowledge, Tableau Knowledge must be turned on in the Site settings. Tableau Knowledge is currently available in Tableau Cloud only. For more information see [Turn on AI in Your Tableau Cloud Site](https://help.tableau.com/current/online/en-us/setup_tabAI_site_setting.htm).

Business preferences can be applied at either the Global level (via Tableau Knowledge) or the workbook level:

**Global business preferences** (Tableau Knowledge):

- Created and managed directly within Tableau Knowledge to apply across an entire knowledge graph.
- Tableau Agent uses global business preferences when processing and answering user requests if the workbook is included as a node in the knowledge graph and that graph is the default graph.
    
    Starting in version 2026.3.5, in the Business Preferences dialog, you can now view any global business preferences that are defined for the knowledge graph that the workbook is a member of. Global business preferences can only be edited in Tableau Knowledge. For more information, see [Add global business preferences](https://help.tableau.com/current/online/en-us/tableau_knowledge_start.htm#add-global-business-preferences).
    
    Global preferences defined in Tableau Knowledge are used by Tableau Agent during query routing and execution. You can view them in the Business Preferences dialog, but they are not displayed, retrieved or listed if you ask for them using Tableau Agent.
    
    ![The Business Preferences dialog showing the Global business preferences tab and content.](/tableau/current/en-us/public/desktop/en-us/Img/tab_gai_dashboard_qa_global_bp.png)

**Workbook-level business preferences**:

- Available in Tableau Cloud version 2026.2.6 and later and Tableau Server version 2026.3.1 and later.
- Uploaded directly to a specific workbook from Tableau Agent in the Dashboards Configuration Settings.
- Tableau Agent uses these preferences when responding to queries within that workbook's dashboards.
- Workbook business preferences are visible and accessible when requesting or managing the list of preferences in the workbook settings.
- When you upload business preferences to a workbook, Tableau Agent will refer to the business preferences document for any dashboard associated with that workbook.
- If your Tableau Cloud site uses Tableau Knowledge, Tableau Knowledge automatically ingests workbook-level business preferences when the workbook is published and includes them in the workbook node if it is included in the default knowledge graph.
    
    ![Tableau Agent Business Preferences dialog showing workbook level business preferences.](/tableau/current/en-us/public/desktop/en-us/Img/tab_gai_dashboard_qa_wb_bp.png)

#### Business Preferences file requirements

**Note**: To upload a business preferences file, you must be granted AI Access permissions on the workbook and have write/edit permissions for the underlying workbook or Published Data Source (PDS).

When creating a business preferences file, make sure it meets the following requirements:

- **File formats**: Supported file types are text files (.txt) and Markdown files (.md).
    
    **Note**: Tableau Knowledge global document uploads also support .pdf, .docx, and .csv files.
- **Structure**: Start each preference item on a new line starting with #. Tableau Agent reads this line item as the header. All text following the header until the next # is treated as part of that preference and counts as one preference.
- **Item limit**: Supports up to 100 preferences (or up to 16,000 characters).
    
    **Note**: The 16,000-character limit starts from the first valid preference header and includes whitespace (front matter excluded). If a file exceeds 16,000 characters, preferences are loaded in order up to that limit. Also, total file size (including front matter) cannot exceed 1MB.
- **Metadata header** (optional): You can include a YAML front-matter block between triple hyphens (---) at the top of the file to describe usage. This block is saved as part of the file, but ignored by Tableau Agent.

To help you create a Business Preferences file you can download an example file and use it like a template, replacing the suggested content with your own content.

![Markdown file example showing sample business preferences used by Tableau Agent in Dashboard Q&A.](/tableau/current/en-us/public/desktop/en-us/Img/tab_gai_dashboard_business_preferences_sample_264.6.png)

#### Tips for creating business preferences

Follow these guidelines when creating your business preferences document:

- **Keep it short**: Write concise, simple instructions to avoid confusing the agent.
- **Include business specific knowledge**: Define domain-specific rules, unique terminology, or custom metrics (e.g., "default year to fiscal year").
- **Be explicit and specific**: Describe unique domain logic clearly. Reference exact field names and specify how calculations apply so Tableau Agent doesn’t have to guess your schema or semantic model.
- **Avoid conflicts**: Creating workbook-level business preferences that conflict with global business preferences defined in Tableau Knowledge can be confusing to the agent.
- **Avoid ambiguity**: Eliminate duplicate or overlapping rules. Make each line item distinct so Tableau Agent can apply them consistently.
- **Break down complex instructions**: Split multi-step or intricate logic into individual, bulleted preferences to improve response accuracy

For more tips and best practices, see “Create Business Preferences” in [Tableau Agent Best Practices](https://help.tableau.com/current/online/en-us/web_author_einstein_best_practice.htm#create-business-preferences).

#### Considerations and limitations

- Publish the workbook to save the uploaded business preference document as part of your configuration settings. For Tableau Cloud, if the workbook node also exists in Tableau Knowledge, then the workbook-level business preferences are updated there as well. Uploaded files aren’t saved when you close a draft.
- If you publish a new update to Tableau Cloud or Tableau Server from Tableau Desktop, the Business Preference file will be removed. Download the Business Preferences file first before publishing any updates, then upload it again.
- Undo and Redo are not currently supported. If you upload the wrong file, you can’t use Undo to revert to the previous state. You’ll need to cancel your editing session, and reopen it to upload a different file.
- Business preferences documents currently only apply to the Dashboard Q&A capability.

#### Upload or manage business preferences

1. In a dashboard, in authoring mode, click the Tableau Agent ![Tableau Agent icon.](/tableau/current/en-us/public/desktop/en-us/Img/tab_gai_desktop_agent_icon.png) icon to open Tableau Agent. If this is the first time opening the pane, click Got it.
2. At the bottom of the Tableau Agent pane, click Configure Settings.
3. Under Dashboard Q&A, verify that Show on this dashboard setting is toggled on.
    
    ![Tableau Agent Configure Settings pane showing the Dasboard Q&A configuration options for Business Preferences.](/tableau/current/en-us/public/desktop/en-us/Img/tab_gai_dashboard_business_preferences_config_264.1.png)
4. Under Configure Business Preferences, click Edit.
5. In the Workbook Business Preferences dialog, do one of the following:
    
    - **Download an example**: Click the drop-down arrow next to Upload File, and select Download an example to get a template showing how to structure your preferences file.
    - **Upload a file**: Select Upload file, select your .txt or .md file, and click open.
    - **Download file**:Click the drop-down arrow next to Upload File, and select Download file.
    - **Replace an existing file**: Click Upload File to replace the existing file.
    - **Remove business preferences**: Click the delete icon to delete the uploaded preferences file.
        
        ![Workbook business preferences dialog showing uploaded business preferences with errors.](/tableau/current/en-us/public/desktop/en-us/Img/tab_gai_dashboard_business_preferences_config_errors_264.6.png)
6. Publish your dashboard to save your uploaded file to the workbook.

### Configure Insight Settings

To modify the default settings for Dashboard Insights, click Configure Settings at the bottom of the pane to open the Configure pane.

**Worksheets**

The Included Visualizations area lists all the worksheets in the dashboard. Clear the check box for any vizzes you don't want the Dashboard Insights capability to consider.

![Tableau Agent Dashboard Agent confgurations pane showing the included visulations section.](/tableau/current/en-us/public/desktop/en-us/Img/tab_gai_dashboard_narratives_config_included_visualizations.png)

**Insight Types**

Tableau Agent supports a number of insight types. If Tableau Pulse is enabled in the Tableau Cloud site, additional insight types will be available. Not all insight types will be evaluated for all vizzes. For example time comparisons won't be available unless there's a continuous date dimension present.

The Insight Types area lists what descriptive analysis Tableau Agent looks for in each viz. If you don't want a specific insight to be included in the output, clear the check box for that insight type. Clearing a check box prevents that insight type from being assessed for the entire dashboard. You can't configure insight types for a specific viz.

![Tableau Agent Dashboard Narratives configuration pane showing included insight types.](/tableau/current/en-us/public/desktop/en-us/Img/tab_gai_dashboard_narratives_config_included_insights.png)

For more details on what each insight type does, click the information icon in the UI or see "Dashboard Insights" in [Tableau Agent for Dashboards](https://help.tableau.com/current/pro/desktop/en-us/dashboard_narratives_overview.htm).

### Test your output

As a dashboard author, you can use Tableau Agent in Dashboards while in the authoring environment. This can be useful to verify that a dashboard presents the analysis you expect and has a clear data story.

It's also important to test the output if you plan to turn this feature on for your consumers to ensure everything looks as it should..

## Tips for getting the best results

- Use the [Tableau Agent Best Practices](https://help.tableau.com/current/online/en-us/web_author_einstein_best_practice.htm) checklist to make sure your data source, workbooks, and dashboard are optimized for Tableau Agent.
- Upload business preferences to improve answer quality for Dashboard Q&A.
- Avoid duplicate field names. Duplicate field names or ones that are too similar can confuse Tableau Agent and it won't know which field to query. Make sure field names are unique, distinct and descriptive.
- Avoid overly complex dashboards. A simple grid design is best. For example, if there are a lot of overlapping floating objects, Tableau Agent may not be able to effectively understand your dashboard layout.
- Give all vizzes a title. Tableau Agent will do its best to interpret what it sees, but it's better to be explicit.
- Relative dates: Tableau Agent handles specific date ranges more reliably than relative date terms (like “last quarter” or “this year”). For example, when asking a question use “Show sales from April 1, 2026 to Jun 30, 2026” or “Filter to Q2 2026".
- Charts built with manipulations of the underlying data may send misleading information to the LLM. To reduce the impact on dashboard consumers, consider not including charts that are built with chart-specific modifications to the data.
    - For example, waterfall charts are constructed using a Gantt mark type with a negative measure to make the bar the correct length. The LLM receives the negative measure and will therefore misconstrue the direction of the mark.

## Be the human at the helm

As with all AI, it's important to review the results you get when using Tableau Agent. Tableau Agent does its best to understand your data, but it might not always get it right. When reviewing insights, always check the output for accuracy. Remember, you know your data best.

If Tableau Agent gets something wrong, you can try getting insights again. You can also provide feedback at any time on the results with the thumbs up or thumbs down buttons that show up with every Tableau Agent response.

![Tableau Agent showing a clickable thumbs up and a thumbs down icon to enale you to give feedback on the agent's response.](/tableau/current/en-us/public/desktop/en-us/Img/tab_gai_dashboard_feedback_264.1.png)

### Troubleshoot Tableau Agent results

Sometimes when Tableau Agent gets it wrong, providing feedback might not be enough. If you need help investigating what went wrong, starting in version 2026.3.1, Tableau Agent makes it easy for you to gather all of the technical details you might need to work with your administrator or Tableau Support agent to troubleshoot the issue.

1. At the bottom of the response that you want to troubleshoot, click the Copy details ![Tableau Agent in Dashboards Copy Details icon to copy the trace ID for a conversation response.](/tableau/current/en-us/public/desktop/en-us/Img/tab_gai_dashboard_copy_details_troubleshooting_icon.png) icon to open the Copy Details popover.
2. Click Copy Details. This copies the Trace ID for the session. The Trace ID can help Tableau troubleshoot the issue.
    
    ![Tableau Agent in Dashboards Copy Details popover to let you copy the Trace ID for a conversation.](/tableau/current/en-us/public/desktop/en-us/Img/tab_gai_dashboard_copy_details_troubleshooting_popover.png)
3. Paste the Trace ID into your document.

## Tableau Agent in Dashboards limitations

Tableau Agent in Dashboards has the following limitations:

- **Cross-Level measures**: Cannot compare measures across different levels of detail (e.g., comparing local loan amounts directly against a global average).
- **Parameter usage**: Passing parameter values into queries is not currently supported.
- **Fiscal Year formats**: Does not auto-detect fiscal dates set via standard Date Properties.
    - _Workaround_: Create a calculated field using a date offset, then hide the original field or add a detailed description (e.g."_Fiscal calendar date field for revenue recognition_").
- **Name filtering**: Specific queries like "customers with the last name of \[X\]" will fail.
    - _Workaround_: Query using "starting with..." or separate full names into distinct Customer First Name and Customer Last Name fields.
- **Virtual connections**: Currently Tableau Agent doesn’t understand field names when a data source uses a virtual connection. Instead the fieldNames is returned as a LUID resulting in Tableau Agent selecting the wrong fields.
- **User filters**: While Tableau Agent respects user filters applied at the data source, if user filters are applied at the workbook or view level, to maintain row level security and governance, Tableau Agent in Dashboards will not answer any questions.
- **Personalization ("My Data")**: Tableau Agent has no concept of current user identity. Asking "What are my sales?" fails.
    
    - _Workaround_: Explicitly state the user (e.g., "What are sales for salesperson = John Doe?").
- **Business preferences**: Business Preferences is not supported in the Configuration Settings pane in Tableau Desktop. If you publish a workbook using Desktop, and the existing published workbook on Tableau Cloud has business preferences, the newly published version from Desktop will overwrite and remove the existing business preferences.
    
    - _Workaround_: Use web editing, or before publishing to Tableau Cloud, download the business preferences and then upload them again.
- **Tableau Desktop**: Tableau Agent in Dashboards isn’t available when connected to Tableau Server. You can configure Tableau Agent in Dashboard settings when connected to a Tableau Cloud site with Tableau Cloud+, Tableau+, or a Tableau Cloud Trial site with Tableau Agent in Dashboards turned on. Tableau Agent in Dashboards capabilities for getting an overview, insights or asking questions using Dashboard Q&A is not supported.