---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 730a95d8a4cf25ec6e6ff2acf5b20418a667e2cc6302ca4155c5d1ca7d469135
title: Use Quiz Styles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_layouts_quizzes_styles.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_quizzes_styles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ef008f37d658fbf6c6122bdc96744aae986f64554d17b36960be5bafaa1cf832
description: Customize the look and feel of inline Point of Sale quiz deep links.
products:
  - Commerce
release: "264"
---
# Use Quiz Styles

Customize the look and feel of inline Point of Sale quiz deep links.

#### See Also

- [_Salesforce Help:_ Create a Quiz](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_quizzes_create.htm&release=264.0.0&type=5 "Use quizzes in Point of Sale to understand your customers' preferences and gather valuable data. Create engaging quizzes, forms, or polls to capture user feedback and information. Add surveys after successful checkouts and include mandatory questions to ensure you get the data you need. You can create quizzes that will allow users to answer a question and see the results of the poll in real-time after submitting their answer.")
- [_Salesforce Help:_ Edit Quizzes](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_quizzes_edit.htm&release=264.0.0&type=5 "Point of Sale quizzes consist of layouts, questions, and customer attributes. Understanding these components helps you to effectively create quizzes. Knowing these components also enables you to avoid errors while editing quizzes. Leverage this knowledge to build effective quizzes in Point of Sale.")

## Create Quiz Styles

1. In CMS, go to **Layouts Pages** | **Personalization** | **Quiz Elements** | **Quiz Styles**.
2. Click **CREATE NEW**.
3. Configure the style options.![The quiz screens styles dialogue, showing the options for configuring style for a quiz.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_quizzes_styles_options.png)
4. Click **SAVE**.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_tip.png)

Tip When you hover over a setting you will see a preview of what the setting does on the right side of the screen.

![A preview of the styles applied to a quiz.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_quizzes_styles_preview.png)

## Assign Quiz Styles to App Config

After creating a Quiz Styles Layout, assign it to the app config:

1. Go to your app config and click **EDIT**.
2. Go to **UI** | **QUIZ LAYOUTS**.
3. Select the Quiz Styles layout from the dropdown.![Dialogue showing a quiz-style layout being assigned to an app config.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_quizzes_styles_assign.png)
4. Click **SAVE**.

## Test Changes

After saving changes to the app config or Quiz Styles layout, the changes are visible after relaunching the app. To test changes without affecting production, use a test app config that is linked to a test Quiz Styles layout.

1. Save an app config or Quiz Styles layout.
2. Relaunch the app.
3. Go to the profile screen that contains quiz answers.