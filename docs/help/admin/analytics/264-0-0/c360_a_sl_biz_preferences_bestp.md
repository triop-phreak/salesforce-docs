---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5ddd7c37256b3b0a820f99ef04e2b91a7032d63d0a5d9d3b3856a4405f6d0d5e
title: Best Practices for Adding Business Preferences
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/c360_a_sl_biz_preferences_bestp.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_biz_preferences_bestp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8c7b952c85bd35c09db91b4a1b0a7b2ab19280035cb2233c4a4a84641e77d184
description: "Follow these guidelines to write effective Business Preferences that helps Concierge: Analytics Q&A work better with your business context and logic."
products:
  - Data 360
release: "264"
---
# Best Practices for Adding Business Preferences

Follow these guidelines to write effective Business Preferences that helps Concierge: Analytics Q&A work better with your business context and logic.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/images/icon_note.png)

Note Agentforce for Analytics is an agent customized for use in Tableau Next, with pre-built capabilities such as Concierge: Analytics Q&A. In this help topic, we refer to Agentforce for Analytics as the "analytics agent" and the Concierge: Analytics Q&A capability as "Analytics Q&A".

## Formatting and Structure

Here's how to format your business preferences to ensure the Analytics Q&A can process them correctly.

- **Clearly separate each preference.** Start each business preference on a new line that starts with a '#' symbol. This helps the system understand and process each preference individually.
    
    Example:
    
    \# This is the first preference
    
    \# This is the second preference
- **Keep it short.** Write concise, simple instructions to avoid confusing the agent.

## Content and Purpose

To help Analytics Q&A perform effectively, follow these best practices when writing your business-specific preferences.

- **Add business-specific knowledge.** Use preferences to guide Analytics Q&A with information about your business, such as:
    - Domain-specific guidelines.
    - Unique terminology for your organization.
    - Information not included in the semantic model schema.
- **Be explicit and specific.** Describe the unique logic or concepts of your domain clearly and concisely. Guide Analytics Q&A with specific fields from your semantic model instead of assuming it understands the data model.
- **Avoid ambiguity and conflicts.** Ensure that you don't have multiple preferences that conflict with and confuse the agent. The more clarity you provide, the better the results.
- **Break down complex instructions.** Separate complex instructions into simpler, distinct preferences to improve the agent's performance.
- **Follow examples.** Review the provided examples for guidance on format and content. Adapt these examples to fit your needs. Consider these common patterns.
    - **For interpretation**
        
        \# ‘Largest’ or ‘smallest’ accounts refer to the accounts with the highest or lowest total\_amount, respectively
        
        \# When a user asks about new leads, return leads created in the last week
        
        \# When referring to opportunities, TPS is short for total product sales
    - **For output**
        
        \# When asking about sales data, always sort by account name
        
        \# When asking about leads, always return the lead's name and status
        
        \# When analyzing deals, always compare to the previous quarter

## Considerations and Limitations

When adding business preferences, keep these limitations and behaviors in mind.

- **Limited instruction size.** You can add up to 50 instructions, with each instruction limited to 300 characters. Keep in mind that adding more instructions increases the size of the agent's prompt, which can result in slower response times.
- **Limited scope of impact.** Business Preferences currently only affect Analytics Q&A conversations in the analytics agent, not other Tableau Next experiences.
- **Preferences are guidance, not commands.** Analytics Q&A uses business preferences as guidance, but it's not guaranteed to follow them in every response.
- **User input has priority.** Analytics Q&A prioritizes a user's direct input over a business preference setting. User input includes:
    - Specific preferences in the user's input.
    - Context from recent conversation history.
    - Filters applied on the page.
- **No feature control.** You can't use business preferences to turn off, modify, or prioritize specific Analytics Q&A features in the analytics agent.

## Testing and Iteration

Optimizing business preferences is an iterative process. Experiment with different instructions and observe the agent's responses to learn what works best for your model and your users.

- **Start small:** Begin with simple business preferences before adding more complex logic.
- **Test your agent:** After adding a business preference, test the agent’s response.
- **Iterate gradually:** Add more business preferences one by one, testing the agent’s response after each addition.

## Permissions and System Behavior

Understand how business preferences behave in different systems and environments.

- **Preference inheritance:** Base semantic models or extended applications don't automatically pass down business preferences. Define them specifically for each semantic model you're working with.
- **How preferences move between systems:**
    - **Packaging and syncing:** When a semantic model is packaged in a data kit, its business preferences are included and shared with other connected organizations.
    - **Promotion to production:** Business preferences move to the production environment along with the semantic model.
    - **Resolving conflicts:** If a conflict between preferences occurs during a promotion, an admin must select which version to keep.

## When to Use a Business Preference

Business preferences are the specific rules, jargon, and logic that a particular team or business unit applies to the data. They add a layer of business context, telling Analytics Q&A and the analytics agent in Tableau Next how to interpret and use the data to answer domain-specific questions.

Key elements of a business preference include:

- **Unique jargon:** They define company-specific terms (for example, "A 'hot lead' is any lead with a score over 90").
- **Business logic:** They explain how different data fields relate to each other based on business rules.
- **Usage guidelines:** They provide instructions on how data should be applied in specific reports or analyses.

## When Not to Use Business Preferences

Business preferences provide semantic guidance to the agent, but they don't perform calculations or control an agent’s core behavior. For more complex needs, use the recommended tools instead.

The following table lists business preferences that are unsupported or should be handled differently. The examples provided show what **not to do**.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d13778e312"><strong>USE CASE</strong>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d13778e317"><strong>Recommendation</strong></th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d13778e321"><strong>Explanation</strong></th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d13778e325"><strong>Example to Avoid</strong></th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="USE CASE" class="slds-cell-wrap" style="vertical-align:top;" headers="d13778e312 ">Definitions that require formulas or expressions </td>

            <td data-label="Recommendation" class="slds-cell-wrap" style="vertical-align:top;" headers="d13778e317 ">Create a calculated field.</td>

            <td data-label="Explanation" class="slds-cell-wrap" style="vertical-align:top;" headers="d13778e321 ">Improves consistency and maintains the integrity of your semantic
              model.</td>

            <td data-label="Example to Avoid" class="slds-cell-wrap" style="vertical-align:top;" headers="d13778e325 "><kbd>Sales per Customer are the Sales divided by the Customer
                Count</kbd></td>

          </tr>
          <tr class="">
            <td data-label="USE CASE" class="slds-cell-wrap" style="vertical-align:top;" headers="d13778e312 ">Manipulate results on the fly (for example, perform addition, subtraction,
              multiplication, division, or calculate percentages or ratios)</td>

            <td data-label="Recommendation" class="slds-cell-wrap" style="vertical-align:top;" headers="d13778e317 ">Create a calculated field.</td>

            <td data-label="Explanation" class="slds-cell-wrap" style="vertical-align:top;" headers="d13778e321 ">This use case is not supported.</td>

            <td data-label="Example to Avoid" class="slds-cell-wrap" style="vertical-align:top;" headers="d13778e325 ">
              <p><kbd>Multiply percentages by 100</kbd></p>
              <p style="margin-bottom:0;"><kbd>Always round
                  scores</kbd></p>
            </td>

          </tr>
          <tr class="">
            <td data-label="USE CASE" class="slds-cell-wrap" style="vertical-align:top;" headers="d13778e312 ">General business context</td>

            <td data-label="Recommendation" class="slds-cell-wrap" style="vertical-align:top;" headers="d13778e317 ">Write direct, actionable guidance.</td>

            <td data-label="Explanation" class="slds-cell-wrap" style="vertical-align:top;" headers="d13778e321 ">Analytics Q&amp;A and the analytics agent need specific instructions on how to
              interpret or display data, not general background information.</td>

            <td data-label="Example to Avoid" class="slds-cell-wrap" style="vertical-align:top;" headers="d13778e325 "><kbd>Tenant is a specific Salesforce product instance. An Account can
                have many Tenants, even of the same type</kbd></td>

          </tr>
          <tr class="">
            <td data-label="USE CASE" class="slds-cell-wrap" style="vertical-align:top;" headers="d13778e312 ">Blocking topics or questions</td>

            <td data-label="Recommendation" class="slds-cell-wrap" style="vertical-align:top;" headers="d13778e317 ">Manage permissions at the data source level.</td>

            <td data-label="Explanation" class="slds-cell-wrap" style="vertical-align:top;" headers="d13778e321 ">This use case is not supported.</td>

            <td data-label="Example to Avoid" class="slds-cell-wrap" style="vertical-align:top;" headers="d13778e325 "><kbd>Don't answer any questions about opportunities</kbd></td>

          </tr>
          <tr class="">
            <td data-label="USE CASE" class="slds-cell-wrap" style="vertical-align:top;" headers="d13778e312 ">Adjust role-specific outputs</td>

            <td data-label="Recommendation" class="slds-cell-wrap" style="vertical-align:top;" headers="d13778e317 ">Create separate semantic models or views for each role.</td>

            <td data-label="Explanation" class="slds-cell-wrap" style="vertical-align:top;" headers="d13778e321 ">This use case is not supported.</td>

            <td data-label="Example to Avoid" class="slds-cell-wrap" style="vertical-align:top;" headers="d13778e325 "><kbd>When a sales rep asks about financial performance, always aggregate
                by quarter and show the average deal size
                trend</kbd></td>

          </tr>
          <tr class="">
            <td data-label="USE CASE" class="slds-cell-wrap" style="vertical-align:top;" headers="d13778e312 ">Alter answer structure.</td>

            <td data-label="Recommendation" class="slds-cell-wrap" style="vertical-align:top;" headers="d13778e317 ">&nbsp;</td>

            <td data-label="Explanation" class="slds-cell-wrap" style="vertical-align:top;" headers="d13778e321 ">This use case is not supported. Analytics Q&amp;A determines the best response
              structure.</td>

            <td data-label="Example to Avoid" class="slds-cell-wrap" style="vertical-align:top;" headers="d13778e325 "><kbd>When responding, don't show a visualization. On every response,
                first tell the user 'Thank you,' then show the answer, and
                then end with 'Goodbye.'</kbd></td>

          </tr>
          <tr class="">
            <td data-label="USE CASE" class="slds-cell-wrap" style="vertical-align:top;" headers="d13778e312 ">Visual formatting.</td>

            <td data-label="Recommendation" class="slds-cell-wrap" style="vertical-align:top;" headers="d13778e317 ">&nbsp;</td>

            <td data-label="Explanation" class="slds-cell-wrap" style="vertical-align:top;" headers="d13778e321 ">This use case is not supported.</td>

            <td data-label="Example to Avoid" class="slds-cell-wrap" style="vertical-align:top;" headers="d13778e325 "><kbd>When displaying sales metrics over time, use a line
                chart</kbd></td>

          </tr>
        </tbody>
      </table>

## Business Preferences vs Descriptions

Business preferences are different than descriptions. Descriptions explain what data is, and business preferences explain how a specific business uses that data.

**Descriptions: The Factual Foundation**

Descriptions are the official, universal documentation for a piece of data. They provide a concise, factual explanation that anyone in the organization can understand, regardless of their specific role. Think of a description as the label on a container that tells you exactly what's inside.

Key elements of a good description include:

- **Objective explanation:** A description makes a clear statement about the data's content.
- **Data origin:** A description explains where information comes from.
- **System purpose:** A description explains what the data is used for (for example, ., "Stores customer shipping addresses").
- **Technical details:** A description provides any necessary constraints, such as units of measurement (e.g., "Weight in kilograms").

**Example: A Sales Data Table**

Here’s how these concepts apply to a sales table:

- **Table:** sales\_transactions
- **Description:** Records all completed sales, including product ID, sale amount in USD, and date of transaction
- **Business preference:** When users ask about 'top-performing regions' they mean the regions with the highest gross sales, excluding any returns or discounts

By using both descriptions and business preferences, you create a data model that is technically accurate and contextually smart. This allows the analytics agent to give more relevant and helpful answers.

## Business Preferences vs Calculated Fields

A calculated field lets you create a new, reusable metric or dimension by applying formulas and logic to your existing data. Use a calculated field to:

- **Perform custom calculations:** Define a precise expression with a formula, such as Profit=Revenue−Cost.
- **Apply conditional logic:** Apply logic to segment data into categories, like IF\[Sales\]>1000THEN"High"ELSE"Low".
- **Manipulate data:** Perform numeric operations or manipulate text on existing data fields.
- **Transform data:** Create custom ratios, flags, or date-based groupings to prepare data for visualizations.

**When to Use Each Field Type**

Deciding between a calculated field and a business preference depends on your goal. This guide outlines the best choices for common scenarios.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:33.33333333333333%"> <col style="width:33.33333333333333%"> <col style="width:33.33333333333333%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Scenario</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Use Calculated Field</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Use Business Preference</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Arithmetic or logic on fields</td><td class="slds-cell-wrap" style="text-align:center;vertical-align:top;"><span style="vertical-align:text-bottom;display:inline-block;"><img style="height:15px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/semantics/images/semanticlayer/SL_Green_Checkmark.png" alt="Use"></span></td><td class="slds-cell-wrap" style="text-align:center;vertical-align:top;"><span style="vertical-align:text-bottom;display:inline-block;"><img style="width:15px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/semantics/images/semanticlayer/SL_Red_X.png" alt="Don't use"></span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Custom groupings or flags</td><td class="slds-cell-wrap" style="text-align:center;vertical-align:top;"><span style="vertical-align:text-bottom;display:inline-block;"><img style="height:15px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/semantics/images/semanticlayer/SL_Green_Checkmark.png" alt="Use"></span></td><td class="slds-cell-wrap" style="text-align:center;vertical-align:top;"><span style="vertical-align:text-bottom;display:inline-block;"><img style="width:15px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/semantics/images/semanticlayer/SL_Red_X.png" alt="Don't use"></span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Adjusting how the analytics agent interprets terminology</td><td class="slds-cell-wrap" style="text-align:center;vertical-align:top;"><span style="vertical-align:text-bottom;display:inline-block;"><img style="width:15px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/semantics/images/semanticlayer/SL_Red_X.png" alt="Don't use"></span></td><td class="slds-cell-wrap" style="text-align:center;vertical-align:top;"><span style="vertical-align:text-bottom;display:inline-block;"><img style="height:15px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/semantics/images/semanticlayer/SL_Green_Checkmark.png" alt="Use"></span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Influencing agentic interpretation or display</td><td class="slds-cell-wrap" style="text-align:center;vertical-align:top;"><span style="vertical-align:text-bottom;display:inline-block;"><img style="width:15px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/semantics/images/semanticlayer/SL_Red_X.png" alt="Don't use"></span></td><td class="slds-cell-wrap" style="text-align:center;vertical-align:top;"><span style="vertical-align:text-bottom;display:inline-block;"><img style="height:15px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/semantics/images/semanticlayer/SL_Green_Checkmark.png" alt="Use"></span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Need for precise and reusable formula</td><td class="slds-cell-wrap" style="text-align:center;vertical-align:top;"><span style="vertical-align:text-bottom;display:inline-block;"><img style="height:15px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/semantics/images/semanticlayer/SL_Green_Checkmark.png" alt="Use"></span></td><td class="slds-cell-wrap" style="text-align:center;vertical-align:top;"><span style="vertical-align:text-bottom;display:inline-block;"><img style="width:15px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/semantics/images/semanticlayer/SL_Red_X.png" alt="Don't use"></span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Expressing a subjective or context-specific rule that is not an expression</td><td class="slds-cell-wrap" style="text-align:center;vertical-align:top;"><span style="vertical-align:text-bottom;display:inline-block;"><img style="width:15px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/semantics/images/semanticlayer/SL_Red_X.png" alt="Don't use"></span></td><td class="slds-cell-wrap" style="text-align:center;vertical-align:top;"><span style="vertical-align:text-bottom;display:inline-block;"><img style="height:15px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/semantics/images/semanticlayer/SL_Green_Checkmark.png" alt="Use"></span></td></tr></tbody></table>