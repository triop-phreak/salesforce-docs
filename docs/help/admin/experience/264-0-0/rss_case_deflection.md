---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b46619dfffc3a66ade028158c6c3ecb1aa9100567ce0fff3505f7375d60617ed
title: Case Deflection
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/rss_case_deflection.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.rss_case_deflection.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2abdd87953d05560aee4c2cebbd28ca0921914c4dc6afea57dd8749399580436
description: The Case Deflection component searches text as it’s being entered into the Contact Support Form component, and returns relevant articles and discussions. If users don’t get the answer they need, they can continue with their request for support.
products:
  - Experiences
release: "264"
---
# Case Deflection

The Case Deflection component searches text as it’s being entered into the Contact Support Form component, and returns relevant articles and discussions. If users don’t get the answer they need, they can continue with their request for support.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note For guest users, a case deflection search matches article titles only. It doesn’t return matches from the body of the article.

If you built your Experience Cloud site before Spring \`18, you could be using the Create Case Form component. A revamped version, ushered in with Spring \`18, has split the component into two: the Contact Support Form and the Case Deflection components. We recommend you update your existing site to use the new components, as future updates and improvements are made on Contact Support Form and Case Deflection. Moreover, the new components allow you to use the Case Deflection Dashboard to verify the efficacy of your site’s case deflection.

1. Select the **Case Deflection** component in the page you’re configuring. Avoid placing the component in the template header or footer of the page. Doing so causes the component to appear on all pages.
2. In the property editor, configure the properties for the component.
    
     
    | Property | Details |
    | --- | --- |
    | **General Settings** | Click to expand. |
    | Title | Bold text that appears over suggested articles and discussions. The default is **Need Answers Fast?**. |
    | Subtitle | Bold subtitle shown over suggested articles and discussions. The default is **Find what you need here.**. |
    | Maximum Suggestions to Display | Maximum number of suggested articles and discussions to show. The default is 6. |
    | **Empty State Content** | Click to expand. |
    | Topic ID | Use the dropdown menu to elect a topic to show before site users start entering text in the Contact Support Form component. If you leave this field empty, the component shows trending topics. |
    | **Content Types** | Click to expand. |
    | Articles | Select to include articles in suggestions. |
    | Discussions | Select to include discussions in suggestions. |
    | **Deflection Metrics** | Click to expand. You can view the data that’s gathered in this section in the Case Deflection Dashboard. This dashboard is available as part of the Salesforce Community Management Package, which you can find on AppExchange. |
    | Ask users if they’re satisfied with the suggested content | Let users tell you whether the suggested articles and discussions helped solve their case. |
    | Satisfaction Prompt | Ask users if they’re satisfied with suggestions. Default text is: **Did the content help solve your issue?** |
    | Ask follow-up prompt | Ask a follow-up question, provided users answer the first question. |
    | Follow-Up Prompt | Enter the text to use for your follow-up question. Default text is: **Stop creating your case?** |
    | Redirect URL for Abandoned Cases | The URL of the page you want users to see if they abandon their case. |
    | Confirmation Message | Default text is: **Got it!** |

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_example.png)

Example Sample Case Deflection component:

![Case Deflection component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/rss_case_deflection.png)

#### See Also

- [Ask Button](https://help.salesforce.com/s/articleView?id=experience.rss_ask_community.htm&release=264.0.0&type=5 "The Ask Button component lets users click a button to ask a question that is then published to the site. Users must log in to ask questions and participate in discussions.")
- [Contact Support & Ask Buttons](https://help.salesforce.com/s/articleView?id=experience.rss_contact_support.htm&release=264.0.0&type=5 "The Contact Support & Ask Buttons component adds two buttons to the page. The Contact Support button lets users click a button to create a case. The Ask button lets members ask a question and publish it to the site. All members must be logged in to ask the site a question.")