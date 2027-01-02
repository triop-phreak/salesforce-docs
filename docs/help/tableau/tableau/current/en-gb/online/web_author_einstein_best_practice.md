---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5dd62c0168ecfa19e536177d0fd4332f7b8e5ea747c797d52c3b63ead37b7703
title: Tableau Agent Best Practices
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/online/web_author_einstein_best_practice.md
canonical_url: https://help.tableau.com/current/online/en-gb/web_author_einstein_best_practice.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cb5d3e8714ff6471d6decd49c449f8bd29f4b914583164e310996feabc255533
description: Frequently asked questions about using Tableau Agent.
products:
  - Data Cloud
---
[Skip to main content](#main-content)

# Tableau Agent Best Practices

Tableau Agent does its best to understand the intent of your questions as well as the context of your data and your business. But without data that is optimised for AI, Tableau Agent can get things wrong.

This article describes some steps you can take to make sure you get the best results from Tableau Agent.

## General Information

### Use clean, well modelled data

Messy data is hard to analyse and Tableau Agent is focused on analysis, not cleaning and prepping your data.

- **Do**: Clean and prep your messy data before analysis. Try using [Tableau Agent in Tableau Prep](https://help.tableau.com/current/prep/en-gb/prep_einstein.htm) to clean your data.
    - **Don’t**: Expect an analytical agent to do data prep.
- **Do**: Use relationships in data modelling.
    - **Don’t**: Use data blending. Tableau Agent doesn’t understand blending and can only be used with the primary data source.
- **Do**: Use certified data sources and update them for AI consumption.
- **Do**: Hide unnecessary fields. If a user shouldn’t build a viz with it, the agent shouldn’t see it.

### Use clear field names and descriptions

Tableau Agent doesn’t understand the data in the same way a human would. Without good names and descriptions, Tableau Agent may misinterpret a field or get confused about which field to query. Remove any guesswork about how the data fits into an analysis.

- **Do**: Use unique, descriptive and complete field names.
    - **Don’t**: Leave a field name as ‘Age’ when it could be ‘Case Age at Close’
    - **Don’t**: Leave abbreviations or ambiguous fields like ‘P\_ID’ or ‘Name’
    - **Don’t**: Use duplicate field names or names that are too similar. For example “Region1”, “Region1\_copy”. Use a distinct name for each field, or hide duplicates if they aren’t needed in your analysis.
- **Do**: Provide a description that defines what the field is.
- **Do**: Include the business context and expected synonyms.
    - **Don’t**: Assume all your users will always refer to the field by its official name
- **Do**: Describe how the field is typically used in analysis and how it’s different from similar fields.
    - **Don’t**: Copy and paste descriptions across similar fields
- **Do**: Maintain the descriptions for standard Salesforce fields.
- **Do**: Document any unique business logic or data anomalies (such as how to interpret nulls or when to use ‘Invoice Date’ rather than ‘Purchase Date’).

### Create Business Preferences

_Applies to Tableau Agent in Dashboards in the Dashboard Q&A capability only_

To ground Tableau Agent in your organisation’s business knowledge, you can define Business Preferences. Business preferences can include things like your organisation-wide rules, terminology and business logic (such as defining fiscal years or stock thresholds).

Starting in version 2026.3, Tableau Agent in Dashboards can integrate with Tableau Knowledge to ingest global business preferences. Tableau Knowledge is an enterprise knowledge management solution that helps AI agents understand your organisation’s data and business context by connecting Tableau Cloud content and business knowledge into live knowledge graphs. For more information, see [About Tableau Knowledge](https://help.tableau.com/current/online/en-gb/tableau_knowledge_about.htm).

Business preferences can be configured at two levels:

- **Global Business Preferences** (defined in Tableau Knowledge):
    
    - Set globally across an entire Knowledge Graph in Tableau Knowledge.
    - Tableau Agent uses these global preferences when responding to user questions processed through natural language capabilities if the workbook is included as a node in the knowledge graph and that graph is the default graph.
        
        **Note**: Global preferences set in Tableau Knowledge apply during query evaluation but do not appear when querying or listing business preferences directly from Tableau Agent in Dashboard Q&A. Tableau Knowledge must be turned on in the Site settings. Tableau Knowledge is available in Tableau Cloud only. For more information, see [Turn on AI in Your Tableau Cloud Site](https://help.tableau.com/current/online/en-gb/setup_tabAI_site_setting.htm).

- **Workbook-level Business Preferences** (set in Workbook/Dashboard settings):
    
    - Uploaded or added directly to a workbook in Tableau.
    - Tableau Agent uses these preferences when responding to user queries for dashboards in that workbook.
    - Workbook business preferences appear when requesting or reviewing the list of preferences for that workbook.
    - Tableau Knowledge automatically ingests these workbook business preferences on publish and associates them with the workbook node if it is included in the knowledge graph.
    - If you ask for a list of Business Preferences using Tableau Agent in Dashboard Q&A, Tableau Agent will return only the workbook-level Business Preferences.

For more information, see [Improve response quality for Dashboard Q&A](https://help.tableau.com/current/pro/desktop/en-gb/dashboard-narratives.htm#improve-response-quality-for-dashboard-Q&A).

When creating your business preferences file, follow these guidelines:

- **Do**: Create clear, concise, individual preferences identified with a “#” at the beginning of each preference item. Tableau Agent reads this line entry as the separator between preferences. You can have one or more additional lines in between this separator to further explain the business preference.
    
    Example:
    
    \# Revenue is in USD
    
    Format with a $, use comma as thousands separators. Do not include cents.
    
    - **Don’t**: Create workbook-level business preferences that conflict with global business preferences defined in Tableau Knowledge.
        
        Tableau Agent can reference both global business preferences and workbook-level business preferences when responding to questions. Conflicting business preferences can cause Tableau Agent to get confused.
        
        **Note**: This only applies if you are using Tableau Knowledge and your workbook is included as a node in the knowledge graph.
    - **Don’t**: Include more than 50 preferences or over 8,000 characters.
        
        **Note**: The 8,000-character limit starts from the first valid preference header and includes whitespace (front matter excluded). If a file exceeds 8,000 characters, preferences are loaded in order up to that limit. Also, total file size (including front matter) cannot exceed 500 KB.
    - **Don’t**: Include complex instructions. Instead, break them down into simple, distinct preferences.
- **Do**: Refer directly to exact field names or calculated fields in your data source to clarify which fields your business preference applies to.
    
    - **Don’t**: Use vague or ambiguous field references that make Tableau Agent guess which field or metric you are referring to.
- **Do**: Create calculated fields directly in your data source before writing your preferences, then reference those calculated fields in your instructions.
    
    - **Don’t**: Write rules in your business preferences that require Tableau Agent to perform raw mathematical manipulations or define multi-step formulas off the cuff. For example, “Multiply percentages by 100”.
- **Do**: Include domain-specific guidelines, unique terminology for your organisation. For example “When referring to opportunities, TPS is short for total product sales”, or information not included in your semantic model schema.
    
    - **Don’t**: Include general business information. Tableau Agent needs specific information about how to interpret or display data.

The following types of business preferences aren’t currently supported:

- **Not for AI use**: Blocking topics or questions. For example, “Don’t answer any questions about salary.”
- **Visual formatting**: For example “Use a line chart when displaying Sales over time.”
- **LLM response structure**: For example, “When responding, don’t show a visualisation” or “On every response, first tell the user ‘Thank you’, then show the answer and then end with ‘Goodbye’.”

### Pre-define calculated fields

While Tableau Agent can help create calculations through natural language, if a user asks for a calculation incorrectly or vaguely, an incorrect calculation can be the result.

- **Do**: Create any common calculations ahead of time so you can ensure consistency and accuracy.

### Specify field properties

The agent relies on field properties as analytical guardrails. Default or misconfigured properties can lead to poor analytical outcomes.

- **Do**: Verify field roles (dimensions and measures) and data types (such as date, numeric, Boolean).
    - **Don’t**: Leave a field such as Postcode as a numeric field (measure) if it should be considered an attribute (dimension).
    - **Don’t**: Leave dates stored as text.
- **Do**: Set a default aggregation.
    - **Don’t**: Assume the user or agent will know to use average with ‘unit price’ rather than sum

## AI readiness checklist

Use this checklist to implement best practices when preparing your published data source and workbooks for AI consumption.

**Model Structure**

![Tick box](/tableau/current/en-gb/online/en-gb/Img/tab_gai_best_practice_checkbox.png "tab_gai") Clean data

![Tick box](/tableau/current/en-gb/online/en-gb/Img/tab_gai_best_practice_checkbox.png "tab_gai") Business preferences (.md or .txt) are uploaded to the workbook with clear rules that describe unique domain logic, and Global business preferences are defined if using Tableau Knowledge.

**Note**: Business Preferences are currently only used by Tableau Agent in Dashboards, in Dashboard Q&A.

![Tick box](/tableau/current/en-gb/online/en-gb/Img/tab_gai_best_practice_checkbox.png "tab_gai") Use relationships in data modelling

![Tick box](/tableau/current/en-gb/online/en-gb/Img/tab_gai_best_practice_checkbox.png "tab_gai") No data blending

**Fields**

![Tick box](/tableau/current/en-gb/online/en-gb/Img/tab_gai_best_practice_checkbox.png "tab_gai") Field names are specific and contextual

![Tick box](/tableau/current/en-gb/online/en-gb/Img/tab_gai_best_practice_checkbox.png "tab_gai") All fields have useful, differentiated descriptions

![Tick box](/tableau/current/en-gb/online/en-gb/Img/tab_gai_best_practice_checkbox.png "tab_gai") Unnecessary fields are hidden

![Tick box](/tableau/current/en-gb/online/en-gb/Img/tab_gai_best_practice_checkbox.png "tab_gai") Common or expected calculations already exist

![Tick box](/tableau/current/en-gb/online/en-gb/Img/tab_gai_best_practice_checkbox.png "tab_gai") Fields have the correct properties: role, data type, default aggregation