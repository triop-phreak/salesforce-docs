---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f706e17b9c1e361a054c2c6b9f07da2a8ed2b956d0377c5c6db4d36126de4b37
title: Create a Checkout Quiz
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_layouts_quizzes_checkout.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_quizzes_checkout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2ddff7416fe0aa7876fd5d95d93a4a9ffb814015f7f7dd626502f26148a09766
description: To collect additional information related to an order in the POS app during checkout, create quizzes that appear either just before tendering payment or just after an order is placed.
products:
  - Commerce
release: "264"
---
# Create a Checkout Quiz

To collect additional information related to an order in the POS app during checkout, create quizzes that appear either just before tendering payment or just after an order is placed.

- Modern POS App build: 8.7.1 or above
- Platform Support: iPhone & iPad
- Offline Support: No
- Technical Prerequisites:
    - For the Checkout Quiz to appear, a quiz must be created and set as the CheckoutQuizLayout in the CMS for the build in question.
    - For the Order Success Quiz to appear, a quiz must be created and set as the OrderSuccessQuizLayout in the CMS for the build in question.

The two quiz layout types that can be used for this are:

- Quiz Prior to Checkout Layout - shown just before tendering.
- Quiz After Order Layout - shown just after a successful order.

After [creating a quiz](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_quizzes_create.htm&release=264.0.0&type=5 "Use quizzes in Point of Sale to understand your customers' preferences and gather valuable data. Create engaging quizzes, forms, or polls to capture user feedback and information. Add surveys after successful checkouts and include mandatory questions to ensure you get the data you need. You can create quizzes that will allow users to answer a question and see the results of the poll in real-time after submitting their answer.") on the CMS, it may be assigned to either the Quiz Prior to Checkout Layout or the Quiz Prior to Checkout Layout for a given app configuration from the UI > Quiz Layouts section.![A quiz assigned to a checkout option in CMS](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_quizzes_checkout_cms.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note Configure either before or after but not both the before and after layouts.

#### See Also

- [_Salesforce Help:_ Create a Quiz](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_quizzes_create.htm&release=264.0.0&type=5 "Use quizzes in Point of Sale to understand your customers' preferences and gather valuable data. Create engaging quizzes, forms, or polls to capture user feedback and information. Add surveys after successful checkouts and include mandatory questions to ensure you get the data you need. You can create quizzes that will allow users to answer a question and see the results of the poll in real-time after submitting their answer.")

## POS Behavior

Learn about how checkout quizzes work in the POS app.

### Quiz Prior to Checkout Layout

When a Quiz Prior to Checkout Layout is set from the CMS, it will be shown in an interstitial anytime the user attempts to tender payment on a new cart. Once the quiz has been completed for a given cart, it will not be shown again until a new cart is created. The user may dismiss this interstitial when it is shown, but once tendering is initiated again, the quiz will be shown again.

![A checkout screen in the POS displaying a pre-checkout quiz](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_quizzes_checkout_before.png)

### Quiz After Order Layout

If an app config has a Quiz After Order Layout set from the CMS, it will be shown in an interstitial on the right when the order success screen is shown for each successful order. The user may dismiss this interstitial without completing the quiz.

![A checkout screen in the POS displaying a post-checkout quiz](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_quizzes_checkout_after.png)

## Known Issues & Restrictions

These are the known issues and restrictions with checkout quizzes.

- Once a question for one of these quizzes is updated from the CMS, all the quiz layouts with the quiz question linked must then be re-saved in the CMS for the question changes to appear in the app.