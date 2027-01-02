---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 81f9803cee91968bfee1dae4d40b7f5c07d70e043856557718ee6062e96aa779
title: Explore Your Data with Tableau Agent
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/online/web_author_einstein.md
canonical_url: https://help.tableau.com/current/online/en-us/web_author_einstein.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 64ae0f7b5829b63e6bfca9ed76985f36e13dfc6f0df5cd87713140b1feefc0f2
description: Explore your data with the generative AI Tableau Agent.
products:
  - Data Cloud
  - Tableau Server
---
[Skip to main content](#main-content)

# Explore Your Data with Tableau Agent

> [!WARNING]
> 
> As of October 14, 2025, Data Cloud has been rebranded to Data 360. During this transition, you may see references to Data Cloud in our application and documentation. While the name is new, the functionality and content remains unchanged.

Tableau Agent is a generative AI feature that helps you explore your data, create visualizations, and uncover insights with the help of a conversational assistant. Connect to a workbook or data source and use natural language to perform visual analysis. Use Tableau Agent and the Tableau UI together to get to insights faster. With Tableau Agent, staring at a blank canvas becomes a thing of the past.

> [!TIP]
> 
> **Note**: This topic describes Tableau Agent in Tableau Desktop dashboard authoring, where you open the agent from the toolbar or Calculation editor while you author. If you’re using **Tableau Studio in Tableau Desktop**, which adds a chat-first start page, and Tableau Skills, see [Use Tableau Agent for Tableau Studio](https://help.tableau.com/current/pro/desktop/en-us/tableau-studio-agent.htm) instead.

In the Tableau authoring experience, you can open the Tableau Agent conversation pane in a worksheet. Tableau Agent can help with tasks like:

- **Jumpstart your analysis**: Tableau Agent can suggest analytical questions based on your data
- **Build a viz**: "How many action movies did each director make?"
- **Choose the best chart type for an analysis**: "Show me the distribution of student's grades"
- **Perform time series analysis**: "What month had the largest growth in number of donors compared to the previous month?"
- **Create calculated fields**: "Create a field that calculates the difference between case open and closed dates and round up to weeks"
- **Explain calculations**: "Explain the "Days to Ship Actual" calculation"
- **Filter and sort data**: "Only look at Saltwater and show me the fish with the smallest tank options"

Tableau Agent creates visualizations based on your data, just like Show Me in Tableau. Chart types that Tableau Agent can currently support include:

- Text
- Heatmap
- Bar
- Stacked bar
- Line
- Dual line
- Area
- Gantt
- Box plot
- Scatter plot
- Histogram
- Symbol map
- Filled map
- Tree map
- Pie
- Bullet
- Bubble

For more information about Tableau chart types, see [Choose the Right Chart Type for Your Data](https://help.tableau.com/current/pro/desktop/en-us/what_chart_example.htm).

**Note**: To use this feature you must sign into a Tableau Cloud site that has Tableau+ and AI in Tableau must be turned on in your site settings. If you don't have Tableau+, but want to try Tableau Agent features, you can sign up for a Tableau Cloud free trial which now includes Tableau Agent features. To start your trial, fill out this [form](https://www.tableau.com/products/trial), or contact your Account Executive. For more information about the free trial or to configure AI in Tableau, see [Turn on AI in Tableau for Your Site](https://help.tableau.com/current/online/en-us/setup_tabAI_site_setting.htm).  
  
Starting in version 2025.3, you can also use Tableau Agent if you are signed into a Tableau Server site with AI in Tableau turned on. For more information, see [Turn on AI in Your Tableau Server Site](https://help.tableau.com/current/server/en-us/sites_gai_server.htm).  

## Tableau Agent and Trust

Tableau Agent in Tableau Cloud is built on top of the [Einstein Trust Layer](https://help.tableau.com/current/tableau/en-us/tableau_gai_einstein_trust_layer.htm) and inherits all of its security, governance, and Trust capabilities. As you interact with Tableau Agent, neither your data nor your conversations that are sent to the Large Language Model (LLM) are saved to the LLM, and no customer data is ever used to train the model.

Tableau Agent only works with the data sources your workbook is connected to. It isn’t aware of any other Tableau data sources, so it can’t suggest relevant content, answer data lineage questions, or answer general-knowledge questions. User-defined policies for row and column level security are respected. The data a user has access to while using Tableau Agent conforms to any row or column-level security policies that you have in place.

When you first open Tableau Agent, it indexes your data to understand the context. This helps Tableau Agent return relevant results based on your questions and your data source. The information it indexes includes field metadata such as field captions, field descriptions from comments(first 150 characters) in Tableau Desktop or from Tableau Catalog, data roles, and data types. It also samples up to 1000 unique field values if the data type is string (text).

Tableau Agent uses the field caption or alias, not the original field name. For example, if you rename "Host" to "Owner", Tableau Agent will recognize "Owner" but might not recognize "Host". Similarly, if you [create an alias](https://help.tableau.com/current/pro/desktop/en-us/datafields_fieldproperties_aliases_ex1editing.htm) like "Breakout"' for "SessionType1", it will recognize "Breakout" but not "SessionType". Tableau Agent can index field descriptions included as comments. For details on adding comments, see [Add default comments for specific fields](https://help.tableau.com/current/pro/desktop/en-us/datafields_fieldproperties.htm?#add-default-comments-for-specific-fields).

The Einstein Trust Layer can be used to mask Personally Identifying Information (PII) before it is sent to the LLM using pattern-based data masking. Using machine learning and pattern matching techniques, PII in prompts are replaced with generic tokens and then unmasked with original values in the response. For more information about how to configure data masking, see [Select What Data to Mask](https://help.salesforce.com/s/articleView?id=ai.generative_ai_mask_select.htm&type=5) or [Large Language Model Data Masking](https://help.salesforce.com/s/articleView?id=ai.generative_ai_mask_data.htm&type=5) in the Salesforce help.

For an additional layer of protection, the Einstein Trust Layer guarantees that after the prompt and response are processed by the LLM, the LLM forgets both the prompt and the response.

If you're using Tableau Agent in Tableau Server (version 2025.3 and later), it doesn't use the Einstein Trust Layer. Instead you connect directly to your Large Language Model provider. For more information, see [AI in Tableau and Trust](https://help.tableau.com/current/tableau/en-us/tableau_gai_einstein_trust.htm).

## Tableau Agent billing considerations

When you turn on and use AI in Tableau features, this usage is unmetered, meaning that AI in Tableau features no longer consume credits. This is a change from previous releases.

- Starting in October 2025, AI in Tableau no longer consumes Einstein Request credits for AI usage.
- Starting in October 2026, Audit and Feedback no longer consumes Flex or Data 360 Data Services credits.

When connecting to Tableau Agent in Tableau Server, you’ll use your own LLM provider instance. Any AI tokens will be billed depending on your agreement with your LLM provider, not by Salesforce.

For more information, see [Billing and Consumption for AI in Tableau](https://help.tableau.com/current/tableau/en-us/tableau_gai_usage.htm).

## Get started with Tableau Agent

**Note**: Tableau Agent is not supported if you are using a Salesforce Government Cloud Org.

Tableau Agent is available through a conversation pane in the web authoring environment when AI in Tableau is turned on for your site. In Tableau Cloud, you can choose to turn it on for a single group of users or for all users on your site. For more information, see [Configure AI in Tableau](https://help.tableau.com/current/online/en-us/setup_tabAI_site_setting.htm#configure-ai-in-tableau).

Use Tableau Agent in:

- Tableau Cloud (requires Tableau+)
- Tableau Server (version 2025.3 and later)
- Tableau Desktop (version 2025.1 and later) when signed into a Tableau Cloud or Tableau Server site with AI in Tableau turned on for web authoring

In Tableau Cloud, you also must have the site role of Creator or Explorer to use this feature.

Tableau Agent in now also available for dashboards. This feature enables Tableau Agent to:

- Review your dashboards and quickly give a summary to tell dashboard consumers what the dashboard is about
- Create insights based on the charts in the dashboard
- Let you dive deeper into your data by asking questions using natural language
    
    For more information, see [Tableau Agent in Dashboards](https://help.tableau.com/current/pro/en-us/dashboard_narratives_overview.htm).

Starting in version 2025.1, Tableau Agent supports English (en\_US) and a subset of other languages. If your Cloud site, Server site, or Tableau Desktop application is set to a language that isn't supported, Tableau Agent responses will be in English (en\_US). For more information about supported languages, see [AI in Tableau supported languages and locales](https://help.tableau.com/current/tableau/en-us/tableau_gai_einstein_trust.htm#supported_language).

Start by creating a new workbook or opening an existing one. For new workbooks, you start by connecting to your data. For faster results, we recommend using Tableau Agent with extracts. However, you can also use Tableau Agent with live database connections, and uploaded files with the following file types:

- .hyper
- .csv
- .txt
- .xlsx

Tableau Agent doesn't support cubes. Also, if you're using data blending, Tableau Agent can only be used with the primary data source.

### Launch Tableau Agent

To open the Tableau Agent conversation pane, do the following:

1. Select the Tableau Agent icon in the toolbar next to Show Me.
    
    ![A blank Tableau worksheet with the Tableau Agent button highlighted](/tableau/current/en-us/online/en-us/Img/tab_gai_einstein_icon_webauth.png)
2. When the pane opens, select Got It to acknowledge the disclaimer and get started.
    
    ![A blank worksheet with the Tableau Agent conversation pane open showing disclaimer text and a Got It button](/tableau/current/en-us/online/en-us/Img/tab_gai_einstein_gotit.png)

### Build and change a viz

Tableau Agent isn't an open-ended chatbot‌. It can only work within your data set and perform a specific set of actions around analysis and viz creation. To understand your data, Tableau Agent starts by indexing the data set you’re connected to. If you’re connected to more than one data set, it will work with the selected data set shown in the Data pane. Tableau Agent only works with the primary data source in a data blend.

**Note**: If you switch to a different data source while Tableau Agent is processing your request, this can cause an error. Wait until Tableau Agent responds before changing data sources; then make a new request using that data source.

Indexing scans the field names, data types (such as dates, text, or number fields), and samples 1000 unique field values to get a sense of what kind of data is in that field. Re-indexing occurs periodically when a change is made, such as renaming a field or creating a new calculated field.

After indexing is complete, Tableau Agent provides some suggested questions you could ask about your data to help you get started, or type your own questions into the text box using natural language to describe what you want.

![A worksheet showing a viz built by Tableau Agent. The conversation pane is open and and shows highlighted questions.](/tableau/current/en-us/online/en-us/Img/tab_gai_einstein_web_auth_questions.png)

After Tableau Agent creates the viz, you can interact and modify it, just like if an analyst built and shared a viz with you. Ask more questions with Tableau Agent to iterate and explore your data further, use Suggestions to get more ideas about questions you can ask, or take the reins and continue your analysis on your own directly in the Tableau interface.

If the viz that Tableau Agent created isn't what you're expecting, you can either provide additional information by typing what you want in the text box, or try selecting the Retry with Tableau Agent ![Button with a curved arrow to regenerate suggested questions](/tableau/current/en-us/online/en-us/Img/tab_gai_einstein_retry_button.png) and Tableau Agent will query the LLM again and provide a new response to your request.

### Use suggestions to jump start your analysis

Whether you're facing a blank canvas or are deeper into your analysis, Tableau Agent can help by suggesting questions you can ask to dig deeper into your data. Before you begin, select the Suggestions button and Tableau Agent will create three questions you might ask based on your data source. To see more questions, select Retry with Tableau Agent ![Button with a curved arrow to regenerate suggested questions](/tableau/current/en-us/online/en-us/Img/tab_gai_einstein_retry_button.png) .

Select a question, and Tableau Agent creates the corresponding viz for you.

![A blank canvas with the Tableau Agent pane open displaing the Suggestions button.](/tableau/current/en-us/online/en-us/Img/tab_gai_blank_slate.png)

Use suggestions to dive deeper into your analysis as you interact with vizzes Tableau Agent has created.

Also, starting in version 2025.1, when you use Tableau Agent to create or modify a calculation and accept the calculation, Tableau Agent offers suggestions about how you might use the calculation in your analysis.

At the bottom of the confirmation response from Tableau Agent, select the Suggestions button and Tableau Agent will suggest some actions you might take to discover more insights about your data. When you do this, the Suggestions button is converted to a Recreate button so that you can go back and recreate the previous viz if needed.

Simply select an option to apply the suggested action to your viz. If you don't like those suggestions, just select Retry with Tableau Agent ![Button with a curved arrow to regenerate suggested questions](/tableau/current/en-us/online/en-us/Img/tab_gai_einstein_retry_button.png) to see more options.

![A viz with the Tableau Agent pane open, showing suggestions for next steps for analysis. ](/tableau/current/en-us/online/en-us/Img/tab_gai_viz_suggestions.png)

### Create calculations

Building calculations in Tableau can sometimes be tricky. If you're new to Tableau, you might not know the right syntax to use or how to properly format your calculation. Tableau Agent can do the heavy lifting for you, keeping you in the flow of your analysis.

Simply ask Tableau Agent to help you create a calculation using natural language to describe what you want to do. Tableau Agent does the following:

- Opens the Calculation Editor
- Adds the suggested syntax
- Names the calculation
- Provides an explanation of the calculation in the Tableau Agent pane to help you evaluate it for accuracy and build proficiency

Review the calculation, edit it if needed, and accept it. Tableau Agent adds the new calculated field to the Data pane and it’s ready to use in your analysis.

There are two ways to ask for help with calculations:

1. **In the conversation pane**: Ask Tableau Agent to create calculations for you as part of the flow of your conversation. Just describe your calculation using natural language, and Tableau Agent does the rest.
    
    ![A worksheet with a bar chart and the calcuation editor dialog open, showing a calculation created by Tableau Agent.](/tableau/current/en-us/online/en-us/Img/tab_gai_einstein_calc.png)
2. **In the Calculation Editor**: Open the Calculation Editor and select the Tableau Agent ![Tableau Agent icon](/tableau/current/en-us/online/en-us/Img/tab_gai_desktop_agent_icon.png) icon. This opens the conversation pane if it isn’t already open. If the conversation pane is open, just type your calculation description in the text box, and Tableau Agent adds the suggested syntax right into the open Calculation Editor.
    
    ![The Calculation Editor dialog with the Einstein icon highlighted](/tableau/current/en-us/online/en-us/Img/tab_gai_einstein_calc_editor.png)

#### Tips for creating calculations

To get the best results when asking Tableau Agent to help you create a calculation, be specific. When your goal is to have Tableau Agent write a calculation for you, use that specific language. For example, “Create a calc…”, “Write a calc…”, “Create a calculated field…”, or simply just “Calculate…”

It's also important to avoid being too generic. For example, instead of saying “Identify my most profitable products”, try “Calculate the profit ratio by product name”.

This helps Tableau Agent understand both your intent (to create a calculation) as well as what you mean by the fields you want to calculate.

#### Calculation Descriptions

Understanding what a calculation does is just as important as creating the calculation itself. Tableau Agent can help with that.

Whether it’s a calculation that Tableau Agent created for you or one that exists as part of your data set, you can ask Tableau Agent to explain the calculation. For example, “Explain the Business Days Between Order and Ship calculation.”

Not only can this help you verify that the calculation does what you need, this feature can also help you build proficiency in using calculated fields in your Tableau analysis.

![Tableau Agent conversation pane showing calculation description.](/tableau/current/en-us/online/en-us/Img/tab_gai_einstein_calc_description_extended.png)

#### Edit calculations

You can edit any calculation that Tableau Agent created for you at any time. You can manually edit the calculation, or you can ask Tableau Agent to help you.

To edit a calculation, do the following:

1. In the conversation pane, find the calculation you want to edit.
2. Click Edit.
3. Manually make your changes in the Calculation Editor and click OK or describe the changes you want to make in the Tableau Agent conversation pane, and let Tableau Agent make the changes for you.
    
    ![A viz showing a bar chart with the calculation editor and the Tableau Agent conversation pane open. In the conversation pane, the Edit button is highlighted.](/tableau/current/en-us/online/en-us/Img/tab_gai_einstein_calc_edit.png)

To ask Tableau Agent to update an existing calculation in the Data pane, open the calculation in the Calculation Editor first.

1. Right-click or Cmd+Click (MacOS) on the field in the Data pane.
2. Select Edit…
3. Manually make your changes in the Calculation Editor and click OK or describe the changes you want to make in the Tableau Agent conversation pane, and let Tableau Agent make the changes for you.

#### Calculation limitations

When creating calculations using Tableau Agent, the following functionality is not yet supported:

- When creating a calculation, Tableau Agent can't yet ask clarifying questions. You might need to be specific or iterate, such as specifying "change the field FIRST NAME into proper capitalization" if there is more than one field with the word "name" in its name.
- Available calculations can vary by connection type. For example, certain date functions such as [DATEPARSE](https://help.tableau.com/current/pro/desktop/en-us/functions_functions_date.htm#dateparse) are only supported by data extracts and a subset of possible connectors.
    
    If your request involves a function that isn't supported by your live data connection, Tableau Agent may create the calculation for you but it will be in an error state. To use the calculation, you'll need to take an extract of your data source first. In some cases there may be alternative functions you can request, such as using DATE instead of DATEPARSE. For more information about these alternatives, see the [functions documentation](https://help.tableau.com/current/pro/desktop/en-us/functions_all_categories.htm).
- Tableau Agent can’t create a calculation and then automatically use it in the viz. Instead do this as a two-step process. Ask for the calculation and add it to the Data pane; then ask for the viz and reference the new calculated field by name.

### Working with filters

You can ask Tableau Agent to filter your viz using natural language. While Tableau Agent does its best to understand your request and return a solution, sometimes it might need your help to return the response that you're looking for. For example, if you have high cardinality fields, fields with a lot of values, Tableau Agent might ask you to select the values you want.

In cases like this, you can select Add Filter in the Tableau Agent pane, and Tableau Agent opens the Filter dialog for you. Just select the values you want and select OK to add your filter to the viz.

![A visulization canvas with the Tableau Agent pane describing how to add a filter and an open filter dialog.](/tableau/current/en-us/online/en-us/Img/tab_gai_einstein_filter.png)

### Conversation history and viz recreation

You interact with Tableau Agent in the conversation pane. The pane is where Tableau Agent offers suggestions for analysis and maintains your conversation history for that session. If you ask a new question, the viz itself updates, but the conversation pane maintains a history of all your requests and Tableau Agent’s responses.

It also has interactive elements such as Retry with Tableau Agent ![Button with a curved arrow to regenerate suggested questions](/tableau/current/en-us/online/en-us/Img/tab_gai_einstein_retry_button.png) to ask Tableau Agent to query the LLM again with the same request and create another version of the viz or Recreate ![Recreate button](/tableau/current/en-us/online/en-us/Img/tab_gai_recreate_button.png) to go back to return to a previous viz without querying the LLM, maintaining the same results.

If you close and reopen the conversation pane while still in your same session, your conversation history persists. If you close your workbook, this clears the conversation with Tableau Agent. The conversation history isn’t saved and doesn’t appear the next time you open the published or saved workbook.

Tableau Agent is a per-sheet experience. There’s no awareness of other worksheets in your workbook and conversations can’t be shared between worksheets. If you change to a new sheet, this starts a new conversation.

If you want Tableau Agent to forget the context of what you’ve done so far, start a new sheet so there’s no history in the conversation pane.

## Tips for getting the best results from Tableau Agent

Tableau Agent does its best to understand your intent and your data. But it’s still learning. Use the following tips to help Tableau Agent do its best and deliver great results for you.

<table style="width: 100%;" class="table--plain">
                    <colgroup><col>
                    <col>
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <th>Tip</th>
                            <th>Problem</th>
                            <th>What to Do</th>
                        </tr>
                        <tr>
                            <td><b>Use clean data</b>
                            </td>
                            <td>Messy data is hard to analyze and Tableau Agent won’t know how to clean and prep your data for you.</td>
                            <td>
                                <ul>
                                    <li>
                                        <p>Use <a href="https://help.tableau.com/current/pro/desktop/en-us/datasource_recommended.htm" target="_blank">certified data sources</a>. The better the data quality, the better results Tableau Agent can return.</p>
                                    </li>
                                    <li>
                                        <p>Clean and prep your messy data before analysis.</p>
                                    </li>
                                    <li>
                                        <p>Make sure field names are descriptive and unique.</p>
                                    </li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td><b>Hide irrelevant fields</b>
                            </td>
                            <td>Similarly named fields in your data set can be confusing to Tableau Agent.</td>
                            <td>Hide fields you don’t need and Tableau Agent won’t use these hidden fields.</td>
                        </tr>
                        <tr>
                            <td><b>Be careful with synonyms</b>
                            </td>
                            <td>Tableau Agent does a good job of understanding common synonyms. For example, it would know that “titles” and “films” could apply to a field called “movies.” However, it doesn’t know about any of your company specific terminology or acronyms that you may use.</td>
                            <td>Refer to the specific fields you’re interested in to help Tableau Agent be more accurate.</td>
                        </tr>
                        <tr>
                            <td><b>Be explicit with your intent</b>
                            </td>
                            <td>Tableau Agent does its best to infer your intent, but it might not always get it right.

</td>
                            <td>If you know you want Tableau Agent to generate a viz, use clues in your request like “show me,” “create a viz,” “build a bar chart.” Alternatively, if you want Tableau Agent to create a calculation, try starting your request with the phrase “Create a calc that...”</td>
                        </tr>
                        <tr>
                            <td><b>Specify how to evaluate “top”</b>
                            </td>
                            <td>Requests like “top products,” “best salespeople,” “highest quarter” can be ambiguous to Tableau Agent and it might not know how to evaluate what “top,” “best,” or “highest is.”</td>
                            <td>State how “top” should be measured and displayed. For example, try asking Tableau Agent to show you the “top 10 products based on profit” or "top 3 products based on sales volume".</td>
                        </tr>
                        <tr>
                            <td><b>Use specific terminology in your requests</b>
                            </td>
                            <td>Tableau Agent can scan your data source for the field names and data in those fields, but it doesn't truly understand the data the way a human can.</td>
                            <td>The more descriptive you are in your request, the better Tableau Agent is at providing a relevant visualization. If you know your data should be evaluated with an aggregation of MEDIAN instead of AVERAGE, specify that.</td>
                        </tr>
                        <tr>
                            <td><b>Break down complex tasks</b>
                            </td>
                            <td>Tableau Agent can’t update the data model and generate a visualization as part of a single step.</td>
                            <td>
                                <p>Break down your tasks into parts and iterate.  For example:</p>
                                <ul>
                                    <li>
                                        <p>&lt;Task 1&gt; "Create a calc called profit"</p>
                                    </li>
                                    <li>
                                        <p>&lt;Task 2&gt; "Show me how profit has varied over time"</p>
                                    </li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td><b>Only asks questions about your data</b>
                            </td>
                            <td>Tableau Agent isn’t a general-purpose chatbot. It can’t answer consulting questions like “how should I analyze my data?” or general questions like “which cat breed makes the best pet?”</td>
                            <td>Ask questions targeted at analyzing your data and iterating and digging deeper into the viz results.</td>
                        </tr>
                    </tbody>
                </table>

## Be the human in the loop

As with all AI, its important to review the results you get when using Tableau Agent. Tableau Agent will do it’s best to understand your data and your intent when asking questions, but it might not always get it right.

For example, Tableau Agent tries to pick a default for things like date granularity (such as year, month, or day) or aggregation (such as median or average). If you know the aggregation you want, it's better to specify this in your request.

If Tableau Agent gets it wrong, you can either restate your request and clarify what you want, or you can interact directly with the viz. After all, you're in the standard authoring environment and have access to all of Tableau's functionality.

You can also provide feedback at any time on the results with the thumbs up or thumbs down buttons that show up with every Tableau Agent response.

![Einstein Copilot conversation pane showing the feedback buttons highlighted](/tableau/current/en-us/online/en-us/Img/tab_gai_feedback1.png)

If you click the thumbs down option, provide additional feedback to help improve Tableau Agent’s responses.

![Dialog showing Einstein Copilot feedback options](/tableau/current/en-us/online/en-us/Img/tab_gai_feedback2.png)

## Tableau Agent limitations

Tableau provides powerful tools for the human analyst, and Tableau Agent is no different. AI in Tableau isn't meant to replace analysts and data explorers; it's here to give you a boost. Your participation in the process is crucial.

### Types of analysis

Tableau Agent can't yet manage consultative questions like "how should I analyze my data?" or "Is there seasonality in this data?". Instead, you need to specify what you'd like to see, such as "What are my sales over time?"

### Unsupported features

Tableau Agent doesn't have access to all of Tableau's authoring features‌ — ‌yet. It is currently available in web authoring and Tableau Desktop (starting in version 2025.1) if you are connected to a Tableau Cloud site with Tableau+ and AI in Tableau turned on in site settings, or if you are connected to a Tableau Server site (version 2025.3 and later) with AI in Tableau turned on.

Some things that Tableau Agent is currently unable to do include:

- Choose a data source for you or do data modeling (such as creating joins or relationships)
- Change data types, field roles, or caption names
- Format a viz. Such as adding fields to the Marks card properties. For example detail or tooltips.
- Add reference lines
- Organize or customize fields using groups, sets, or parameters
- Create interactivity with elements such as filter controls, parameters, and actions
- Build dashboards
- Analyze large data sets. Tableau Agent will not work as well if you have hundreds or thousands of fields in your data set, especially if they are similarly named. If you try to filter against fields that are high-cardinality (many distinct values for a single field), Tableau Agent might need you to manually perform your filter operations.
- Block indexing refreshes after data model changes
- Support all languages. Tableau Agent supports English (en\_US) and a subset of other languages. If your data source field names and values are not in the same language as your user language settings or not the same as the language you are interacting with Agent in, use the exact field name and values in your requests. For information about the languages Tableau Agent currently supports, see [AI in Tableau supported languages and locales](https://help.tableau.com/current/tableau/en-us/tableau_gai_einstein_trust.htm#supported_language).

## Other articles in this section