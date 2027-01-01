---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 928b1abb42f2c1ba9c453aa1faacecaca4b25764de0c47a52edc83e4ccffe3dc
title: Use Polls
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_layouts_quizzes_poll.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_quizzes_poll.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 513c87841018129e0ea8a19751d3bfd1d36e5165252f1c83e889ce460893f8e2
description: The quiz feature in Point of Sale can be used to administer a poll where users submit an answer and instantly see the poll results.
products:
  - Commerce
release: "264"
---
# Use Polls

The quiz feature in Point of Sale can be used to administer a poll where users submit an answer and instantly see the poll results.

#### See Also

- [_Salesforce Help:_ Create a Quiz](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_quizzes_create.htm&release=264.0.0&type=5 "Use quizzes in Point of Sale to understand your customers' preferences and gather valuable data. Create engaging quizzes, forms, or polls to capture user feedback and information. Add surveys after successful checkouts and include mandatory questions to ensure you get the data you need. You can create quizzes that will allow users to answer a question and see the results of the poll in real-time after submitting their answer.")

## Create a Poll

1. Go to **Layouts Pages** | **Personalization** | **Quiz Elements** | **Customer Attributes.**
2. Create the customer attribute that will be associated with the poll question.
3. Go to **Layouts Pages** | **Personalization** | **Quiz Elements** | **Quiz Questions**.
4. Create a question by clicking on the + icon.
5. Fill out the fields and for the Answer Type select Poll.![Quiz question attribute dialog. showing the settings available for a poll.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_quizzes_poll_question_attributes.png)

## Creat a Poll Layout

A layout can have only one poll question. The configuration of the layout is the same as multiple choice quiz questions. The [Edit Quizzes](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_quizzes_edit.htm&release=264.0.0&type=5 "Point of Sale quizzes consist of layouts, questions, and customer attributes. Understanding these components helps you to effectively create quizzes. Knowing these components also enables you to avoid errors while editing quizzes. Leverage this knowledge to build effective quizzes in Point of Sale.") article covers the configuration of multiple-choice questions.

## Style the Overlay Text

After the user selects an answer, the poll results are displayed on top of each answer cell. The style of the text is configurable in the Quiz Styles layout. For details on how to create a Quiz Styles layout and associate it with an app config refer to the [Use Quiz Styles](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_quizzes_styles.htm&release=264.0.0&type=5 "Customize the look and feel of inline Point of Sale quiz deep links.") article.

1. Go to **Layouts Pages** | **Personalization** | **Quiz Elements** | **Quiz Styles**.
2. Next to Polling Results Text click **FONT SETTINGS**.![The font options dialog.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_quizzes_poll_font_options.png)
3. Customize the font and click **SET**.
4. Click **SAVE**

## POS Behavior

The user is presented with several options to choose from. Once the user selects an option, the polling results are displayed.![A phone shows a voting poll for bear sweaters before and after the use of voted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_quizzes_poll_pos.png)