---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a5bb513b4e4de8df6b76561880f0573fcc406e083a117a04560f2ed09d7fdc2a
title: Display Similar Questions and Articles in Chatter
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/collab_chatter_questions_deflection.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.collab_chatter_questions_deflection.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 42954a6256ceefc3505e58645590da11cea8b1285c619055211f8c4c40c4093b
description: In Salesforce Classic, you can reduce duplicate content by showing similar questions and relevant Salesforce Knowledge articles. In Chatter, potential answers pop open as the user asks a question. In Experience Cloud sites with Chatter, question deflection features are available through Experience Builder components.
products:
  - Experiences
release: "264"
---
# Display Similar Questions and Articles in Chatter

In Salesforce Classic, you can reduce duplicate content by showing similar questions and relevant Salesforce Knowledge articles. In Chatter, potential answers pop open as the user asks a question. In Experience Cloud sites with Chatter, question deflection features are available through Experience Builder components.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Chatter Questions is available in: <strong>Group</strong>, <strong>Professional</strong>, <strong>Developer</strong>, <strong>Performance</strong>, <strong>Enterprise</strong>, <strong>Contact Manager</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_note.png)

Note

- Besides Salesforce Classic, question deflection is available in sites that are built on the Customer Service (Napili) template or built with Salesforce Tabs + Visualforce. For more information, select these components on an Experience Builder page, and view their properties [Ask Button](https://help.salesforce.com/articleView?id=rss_ask_community.htm&language=en_US) and [Contact Support and Ask Buttons](https://help.salesforce.com/articleView?id=rss_contact_support.htm&language=en_US).
- Similar Questions and Similar Articles aren’t available in Lightning Experience or the Salesforce app.

When a user enters a question in Chatter, similar questions automatically appear in a list below the question title field. To show relevant Knowledge articles along with similar questions, [enable Similar Articles](https://help.salesforce.com/s/articleView?id=experience.collab_chatter_questions_knowledge_deflection_enable.htm&release=264.0.0&type=5 "When users ask questions in Salesforce Classic, similar questions appear as they type. If you’d like relevant Salesforce Knowledge articles to appear, too, you can enable Similar Articles.").

List of similar questions and articles below the question title field:

![Question article drop-down action](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/rss_deflection_questions_articles.png)

- 1: Book and question mark icons indicate whether a search result is an article or a question.
- 2: Question results show the question title, the number of answers, and a green flag with the text Answered when a best answer is selected.

Users see up to 10 results in the results list, with questions appearing before articles. Salesforce shows an equal number of questions and articles. But if there aren’t enough of one result type, extra results of the other type are shown. If no question or article title matches the text entered by the user, the results list doesn’t appear.

Results are based on whether the question or article title contains the text entered by the user. The search accounts for partially matching terms and non-adjacent terms. For example, the results for “best backpack” could include a question titled “Which backpack is best for day hikes?”, and the results for “backpack” could include an article titled “Backpacking Tips.”

The user can conduct a search that also scans question descriptions and article text by pressing TAB or clicking out of the title field. Moving out of the title field causes a separate list of results to appear below the question publisher.

Advanced dropdown search results of similar questions and articles:

![Search results after pressing TAB](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/rss_deflection_tab_out.png)

If no result answers the user’s question, they can post their question by clicking **Ask**.

#### See Also

- [Track Use of Chatter Questions in Your Salesforce Organization and Experience Cloud Sites](https://help.salesforce.com/s/articleView?id=experience.collab_chatter_questions_reporting.htm&release=264.0.0&type=5 "Keep tabs on the use and adoption of Chatter Questions in your organization or sites with reports and dashboards.")