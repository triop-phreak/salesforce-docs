---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: eb5b925806faab712c41878a818cf65b6bc7024d66d7c80843ee0663105697f8
title: Why visual analytics?
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/blueprint/bp_why_visual_analytics.md
canonical_url: https://help.tableau.com/current/blueprint/en-gb/bp_why_visual_analytics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 68c5a9f3a6ad57a9564ae3f79cc6e54d03004881ed2c6b86f9e1f35fb0f5e6ca
description: Blueprint explanation of why visual analytics accelerates exploration using pre-attentive attributes.
---
[Skip to main content](#main-content)

# Why visual analytics?

> [!TIP]
> 
> This content is part of Tableau Blueprint – a maturity framework allowing you to zoom in and improve how your organisation uses data to drive impact. To begin your journey, take our [assessment](https://www.tableau.com/en-gb/learn/webinars/tableaus-blueprint-self-assessment).

Visual analytics is a means of exploring and understanding data. It supports and accelerates the analysis process itself. You can ask a question, get the answer and ask follow-up questions – all within a visual interface. A story unfolds from one visual summary to another. Later, you can retrace the story to rethink, explore further and share. In short, visual analytics helps you to go in any direction with your thoughts while you view and interact directly with the data.

## Pre-attentive attributes

Visual analytics relies on pre-attentive attributes to guide you down the most useful paths. Pre-attentive attributes are information we can process visually almost immediately, before sending the information to the attention processing parts of our brain. The pre-attentive attributes are shown here:

![A grid of images demonstrating key visual perception concepts.](/tableau/current/en-gb/blueprint/en-gb/Img/bp_why_visual_analytics.png)  
Pre-attentive attributes

These are generally the best ways to present data, because we can see these patterns without thinking or processing. In fact, these attributes evolved in humans as ways to assess a situation quickly, discern a pattern and decide whether to react. When authoring visualisations in Tableau, content creators will be visually encoding data to reveal new insights.

## Explaining visual encoding

As you deploy Tableau broadly across the organisation, some people will see the immediate value of visual analytics while others may hold on to traditional spreadsheets or reports in a tabular format. You’ll likely need to communicate the value of visual analytics and help those people see data differently by walking through what’s possible when data is visually encoded – namely by using colour, shape and size.

These steps are helpful in making data visualisations more familiar if you’re creating them for someone else. First, start with a familiar tabular format. Here’s an example of how someone might view sales and profit in a text table. To find the highest and lowest values, it requires a full table scan of the rows and columns.

![A table that shows sales and profit figures by region, category and sub-category.](/tableau/current/en-gb/blueprint/en-gb/Img/bp_why_visual_analytics_1_512x278.png)

Tabular data, plain

Adding colour to negative numbers and formatting them with parentheses makes them stand out, but only if you’re looking for negative numbers. For everything else, a table scan is required to compare values.

![A table that shows sales and profit by category, sub-category and region.](/tableau/current/en-gb/blueprint/en-gb/Img/bp_why_visual_analytics_2_512x277.png)

Tabular data with a colour for negative values

Next, as an intermediate format between a text table and a full visualisation, colour can be applied to show high and low values, but it still requires the viewer to reconcile ranges of colour between the two measures.

![A heatmap that shows sales and profit figures across various product categories and regions.](/tableau/current/en-gb/blueprint/en-gb/Img/bp_why_visual_analytics_3_512x236.png)

Tabular data with sales and profitability by colour gradients

Finally, show the full visualisation with sales encoded by length and profit encoded by colour. Immediately, the viewer can see highest sales and lowest profit.

![A bar chart that compares sales and profit for each sub-category of product by region.](/tableau/current/en-gb/blueprint/en-gb/Img/bp_why_visual_analytics_4_509x279.png)

Visual data with sales by bar length, profitability by colour

Using this approach, you’ll be able to introduce and explain the benefits of visual analysis to your organisation’s Tableau users. You should record your own introduction video and post it on the enablement intranet.