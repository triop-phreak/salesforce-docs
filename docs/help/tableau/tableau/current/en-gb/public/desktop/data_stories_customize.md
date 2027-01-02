---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3023d0d7d54abbb23f66c85cec4beb4be269f9f587efbec03211f8a6a8f7ed69
title: Customise Your Tableau Data Story
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/public/desktop/data_stories_customize.md
canonical_url: https://help.tableau.com/current/public/desktop/en-gb/data_stories_customize.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 141839c65d023fa3a38b7c1f66e4d5852a008b786c0105bf0b4655955f53e2ab
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Customise Your Tableau Data Story

**Important changes for Tableau Data Stories**

Tableau Data Stories were retired in Tableau Desktop, Tableau Cloud and Tableau Server in January of 2025 (2025.1). With advances in natural language technologies, we're developing an improved interface that will make it easier to ask questions of your data and stay on top of changes. For more information, see [How Tableau Pulse powered by Tableau AI is Reimagining the Data Experience](https://www.tableau.com/en-gb/blog/tableau-pulse-and-tableau-ai).

You can use custom language, tailored to your audience, to supplement your Tableau Data Stories with insights specific to your business. Identify the analytics and data from the Data Story that matters most to your audience, and use your own language to create the most impactful story. As with the overall Tableau Data Story, data and variables used in custom content are dynamic, adjusting along with the dashboard.  

## Add your own insights

1. In your Data Story, click Edit to open the Edit dialog box.
2. Find the section you want to write about and click Add Custom Item.  
      
    ![Edit story dialog box that allows users to choose which sentences appear in a story](/tableau/current/en-gb/public/desktop/en-gb/Img/data_stories_custom_add.png)
3. Enter your custom text in the field that appears.
4. Click Save.

## Add headers and footers

You can insert custom text at the top and bottom of your Data Story. With headers and footers, you can add your own qualitative analysis to stories, include additional explanations of data trends or append legal and privacy disclaimers.  
  

1. In your Data Story, click Edit to open the Edit dialog box.
2. Click the Show note switch.
3. Enter your custom note.  
      
    ![Edit story dialog box with the Show note switch in the On position. The custom note says “This is my custom note.”](/tableau/current/en-gb/public/desktop/en-gb/Img/data_stories_custom_note.png)
4. Click Save.

Your note now appears at the top or bottom of your Data Story.  

## Add functions

Using a function in your Data Story is a great way to customise your story and find the insights that are most important to you and your business.

For example, if you want to know the average sum of tourism revenue over a period, select Average as your function and then designate the measure as SUM (Tourism Inbound). This returns the average sum of inbound tourism.  
  

1. In your Data Story, click Edit to open the Edit dialog box.
2. Click the menu on the right-hand side of the box and select Add Function.  
      
    ![Edit story dialog box where one story sentence is selected so the menu is open. The “Add Function” option is highlighted.](/tableau/current/en-gb/public/desktop/en-gb/Img/data_stories_custom_add_function.png)
3. Select a Data Story Function and fill in the required fields.  
      
    ![An open field for typing the function, and drop-down menus for defining a custom function, dimension, measure and filter dimension value.](/tableau/current/en-gb/public/desktop/en-gb/Img/data_stories_custom_add_function_complete.png)
4. Click Add to Section.
5. Click Save.  
      
    ![An example story that has a custom note in the footer. The custom note is highlighted, and the rest of the story is in shadow. The note says “Average Sum per Year 434.09 billion.”](/tableau/current/en-gb/public/desktop/en-gb/Img/data_stories_function_story.png)

The custom content now appears in your Data Story.  
  

## Add conditions

For each custom sentence you write, you can add a condition that determines whether the sentence renders in your Data Story. If the condition is met, the custom sentence appears in your story. If the condition isn't met, the custom sentence doesn't appear.  

You can apply multiple conditions to each custom sentence, and the conditions can be combined using the Any or All buttons within the Add a condition dialog box.

Conditional statements are most often used with numerical comparisons, but the function also supports string matching using the equal (=) or not equal (!=) symbols.  
  

1. In your Data Story, click Edit to open the Edit dialog box.
2. Enter your custom sentence.
3. Click the menu on the right-hand side of the box and select Add Condition.
4. Define the custom function to be used to inform the conditional logic. In this example, the sentence "We have met our quota" appears if the Sum of Tourism Inbound is greater than 5 trillion.  
    ![A text field where you can enter a condition. There is a button to “Add condition” and two formula fields to define when the condition is met.](/tableau/current/en-gb/public/desktop/en-gb/Img/data_stories_custom_add_condition.png)
5. Click Add to Section.
6. Click Save.

The custom sentence now appears in your Data Story only if the conditions are met.  

## Duplicate custom content

You can easily duplicate custom content added to your Data Story, making it easier to build different variations of a sentence. We recommend copying a fully built custom sentence when applying thresholds, building in language variation and creating different logical variations.  
  

1. In your Data Story, click Edit to open the Edit dialog box.
2. Create a custom sentence, complete with functions and conditions, if desired.
3. In the completed sentence box, Click the menu in the right-hand side of the box and select Duplicate.  
    ![Edit story dialog box where one story sentence is selected so the menu is open. The “Duplicate” option is highlighted.](/tableau/current/en-gb/public/desktop/en-gb/Img/data_stories_custom_duplicate.png)
4. Click into your duplicated sentence, update as desired and click Add to Section.
5. Click Save.

When you copy a sentence, all functions and conditional statements also copy over. The copied bullet appears directly below the original bullet in the same section.

**Note**: Copied bullets can only be added to the section that the original bullet is in.  

## Add custom content in drilldown sections

For stories that have two dimensions, each section after the first section is called a drilldown section. Drilldown sections focus on an individual primary dimension entity (i.e. The Americas in the following example).  

Because the drilldown sections have the same content structure, custom content added in the first section (i.e. Europe) is applied to each additional section (i.e. The Americas). You can only create or edit content in the first drilldown section.  
  

1. In your Data Story, click Edit to open the Edit dialog box.
2. In the first drilldown section, click Add Custom Item to each entity.
3. Enter your custom content.
4. Click Save.  
      
    ![Edit story dialog box that has a button that says “Add Custom Item to each entity”](/tableau/current/en-gb/public/desktop/en-gb/Img/data_stories_custom_drilldown_after.png)

Custom content in drilldown sections already has a context variable called Current Category value (dynamic). This creates a dimension value option called Current Category value (dynamic), which always represents the section that the drilldown section is about.

> [!TIP]
> 
> To create content that only appears in a single specific drilldown section, you can use conditional logic to ensure it only writes where appropriate.

## Other articles in this section