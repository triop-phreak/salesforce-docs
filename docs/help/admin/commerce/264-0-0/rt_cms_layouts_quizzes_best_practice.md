---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 67bad8d50f0a12f7f0f4e47a806d503db172aaff26e3bdeabd828298a5a69db5
title: Quiz Best Practices and Recommendations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_layouts_quizzes_best_practice.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_quizzes_best_practice.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 30615366fb7bd3c0a67da2dfd492d8bf4c42b7e7e38c653015636ff07614d761
description: Create effective quizzes in the POS app that engage users and gather valuable insights. Follow these best practices for designing multipage workflows, providing clear answer summaries, and optimizing answer layouts. These guidelines help you build quizzes that are user-friendly and provide actionable data.
products:
  - Commerce
release: "264"
---
# Quiz Best Practices and Recommendations

Create effective quizzes in the POS app that engage users and gather valuable insights. Follow these best practices for designing multipage workflows, providing clear answer summaries, and optimizing answer layouts. These guidelines help you build quizzes that are user-friendly and provide actionable data.

## Multi-Page Workflow

If you create a quiz with multiple pages, it's helpful to understand the user flow. As an example, say that you create a quiz with four pages and one question per page. The first three pages will have the NEXT button and the last page has a SAVE button that saves the answers. 

When the user takes the quiz for the first time, they see this flow:

![A multipage quiz taken by a user for the first time showing that pages initially have a next button and the last page has a save button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_quizzes_best_practice_multi_page.png)

## Answer Summary

When creating a quiz, you can specify whether you want to generate a layout that displays the user's answers. A use case for an "Answer Summary" layout would be if you want to create a "My Profile" page. After the user completes the quiz, the user would be taken to the "My Profile" (that is, Answer Summary) Layout. 

## Edit Answer Layouts

If you decide to include an answer summary layout, you can additionally specify whether to include "Edit Answer" layouts. These layouts allow the user to edit individual questions from the "Answer Summary" page without having to go through the multipage workflow. Using the "My Profile" example from above, the "Edit Answer" layouts could be used to allow the user to edit specific profile attributes. Each EDIT button takes the user to a Layout for that specific question. The SAVE button on the edit question layout takes the user back to the profile page.

![The flow from a summary layout to edit answers layout.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_quizzes_best_practice_edit_answers.png)