---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 619d0beebf5e5f8a253915e2b918a9f61f90a19e0f5e058a864e8b3c6f6a2e5c
title: Related Questions List
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/rss_related_questions.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.rss_related_questions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ede662ff28a0080c2b14b162a090b307e18f56f2a56732bc7b2c25df16e2f21d
description: The Related Questions List component displays the questions related to the question the user is viewing.
products:
  - Experiences
release: "264"
---
# Related Questions List

The Related Questions List component displays the questions related to the question the user is viewing.

In the Page Editor, you can configure the Related Questions List component on the Question Detail page. To use this component, your site must have a best answer for at least one question. The component can occasionally be empty. For example, if there aren't any questions related to the current question, or if the current question was asked in the last 24 hours, no related items populate the component.

1. Select the **Related Questions List** component.
2. In the property editor, configure the properties for the component.
    
     
    | Property | Details |
    | --- | --- |
    | Number of Questions | Enter the maximum number of questions to display in the list. You can display up to 10 questions. The default value is 5. |
    | Title | Enter a title for the list of related questions. The default text is Related Questions. |
    | Show Views | Select to show only the number of times a question is viewed, remove liked or commented on,![View count icon and count](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/view_count.png). Clear to hide the view count. |

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_example.png)

Example Sample Related Questions List component:

![Related Questions List page element](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/related_questions.png)

#### See Also

- [Which Components Can I Use with Each Aura Template?](https://help.salesforce.com/s/articleView?id=experience.rss_component_reference_table.htm&release=264.0.0&type=5 "Aura site templates, such as Customer Service and Partner Central, are each composed of pages, which in turn are made up of customizable components. Consult this table to find out which Aura template each component can be used in, and when the component became available.")