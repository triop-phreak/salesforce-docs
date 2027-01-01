---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 47d6b637f26b699dd469f5a627c9f312b8614961af5ad23bf3a66870cf2c4a58
title: Set Up Product Feedback Quizzes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_layouts_quizzes_feedback.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_quizzes_feedback.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 52d16dc01fa72e294042e31391bc2da6ab63bebec2c3ae2b9ced5acac3a7859b
description: Capture customer feedback about a product using the POS app. By configuring CMS, you can gather valuable insights on products from customers within the app. This feedback loop empowers businesses to promptly address concerns, refine offerings, and improve customer satisfaction. Use the customer's voice to optimize product experiences and drive business growth.
products:
  - Commerce
release: "264"
---
# Set Up Product Feedback Quizzes

Capture customer feedback about a product using the POS app. By configuring CMS, you can gather valuable insights on products from customers within the app. This feedback loop empowers businesses to promptly address concerns, refine offerings, and improve customer satisfaction. Use the customer's voice to optimize product experiences and drive business growth.

![A form displays feedback options for fit, color, and fabric.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_quizzes_feedback_quiz.png)

#### See Also

- [_Salesforce Help:_ Create a Quiz](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_quizzes_create.htm&release=264.0.0&type=5 "Use quizzes in Point of Sale to understand your customers' preferences and gather valuable data. Create engaging quizzes, forms, or polls to capture user feedback and information. Add surveys after successful checkouts and include mandatory questions to ensure you get the data you need. You can create quizzes that will allow users to answer a question and see the results of the poll in real-time after submitting their answer.")

## Create a Product Feedback Quiz

First, create a quiz.

1. In CMS, go to **Layouts** | **Personalization** | **Quizzes**.
2. Click the plus (+) icon.
3. Select **Quiz**.
    
    Enter a title and configure the rest of the fields. ![A form displaying question attributes and answer options.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_quizzes_feedback_question_attributes.png)
4. Save your changes.
5. To customize the quiz answers, go to **Quiz Layouts** and select a question page.
    
    ![A user interface displays options for editing a quiz layout.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_quizzes_feedback_quiz_layout.png)
6. Double-click into a cell and a modal will pop up allowing you to customize a selected and unselected answer.
    
    ![A configuration modal displays quiz answer settings.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_quizzes_feedback_quiz_answers.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)
    
    Note In addition to the dropdown list of fonts you can enter the font name manually. Out-of-the-box iOS supports many fonts. Go to [iosfonts.com](https://iosfonts.com) for the entire list.

## Enable Client Feedback Module

Enable the client feedback module in the app config:

1. In CMS, go to **Apps** | **All**.
2. Edit a selected app config.
3. Go to **Modules** | **Clienteling**.
4. Enable Show Product Feedback in Clienteling.

## Assign the Quiz Layout to PDP

Assign the Product Feedback Quiz to the PDP:

1. In CMS, go to **Apps** | **All**.
2. Edit a selected app config.
3. Go to **Advanced** | **Platforms** | **PDP Layouts**.
4. Click the Edit icon next to the PDP name.
5. Under Properties select the Product Feedback Quiz Layout from the dropdown.