---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8e2c54e6e264398893fd6f05cd8e4439e8c6ad505d4b2d6cf02c6bc2d4d7b36d
title: How Does AgentExchange Search Work?
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/appexchange-publish-how-search-works.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/appexchange-publish-how-search-works.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 23d368a079e01fbe6f9b3c0c7f9aa471879a4b7765617b54489ea5ba64d5e0e5
products:
  - AppExchange
---

# How Does AgentExchange Search Work?

Search is one of the most popular ways that Salesforce customers find solutions on AgentExchange. Learn how keyword relevance, semantic meaning, and trust score influence the search results that customers see. Then apply tips to help customers discover your listing when they search for a solution to a business problem. You can also learn how your listing text appears outside AgentExchange and how to measure the results of your changes.

**note:** The AgentExchange team continues to work to improve the search functionality, and partners can expect future updates that will introduce new features and refine existing ones. These updates can affect factors such as listings' rankings and trust scores. To align with the evolving search criteria, stay informed, and regularly review and optimize your listings.

## What Influences AgentExchange Search Results?

When someone searches AgentExchange, three factors influence the results they see. Keyword relevance is the most important factor, followed by semantic meaning, and trust score.

![An illustration of a search bar and the three factors that influence search results, which are keyword relevance, semantic meaning, and trust score.](https://developer.salesforce.com/docs/media/appexchange_search_factors.png)

## Keyword Relevance

Keyword relevance considers how closely customers' search terms align with text on your listing. The more that the search terms align with your listing text, the higher its keyword relevance. AgentExchange weighs the title, brief description, highlights, and publisher name more heavily than other listing text.

For example, a customer visits AgentExchange to find a solution for administering feedback surveys. Their search includes the terms "feedback" and "surveys". AgentExchange listings that include these words have a higher keyword relevance than listings that don't.

## Semantic Meaning

Semantic relevance uses Salesforce Data 360's vector search capabilities and returns results that are semantically related to a query. It uses natural language processing and machine learning to understand customer queries and how the words are connected. It finds listings that match the customers' business needs even if they use different words.

For example, a customer searches for tools to create contracts in real time while negotiating with users over the phone. Instead of requiring the customer to know specific terms like "CLM" or "telephony integration", the semantic search engine understands the business needs. It recognizes that the customer needs contract lifecycle management solutions with real-time communication features and shows relevant solutions.

## Trust Score

Every listing on AgentExchange has a trust score that reflects its quality and reliability. This score helps customers identify well-maintained solutions. Higher trust scores mean more reliable listings that other users recommend.

Trust score combines customer feedback with active publisher support. Listings with positive feedback earn higher scores. The score also reflects how actively publishers maintain their solutions, including recent updates and new version releases.

Ask customers for reviews regularly, and release updates often. Ratings affect the AgentExchange trust score.

## How Can I Make My Listing Easy to Find in AgentExchange Search?

Use these tips to make your listing stand out in the AgentExchange search results.

|Factor|Tips|
|------|----|
|Keyword Relevance|<ul><li>Identify the business problems that your solution addresses, and include keywords that cover them. When you incorporate keywords into your listing, focus on the title, brief description, and highlights. The tagline is the line that buyers read first, so make it clear and specific too.</li><li>Write each highlight as one complete answer. Frame it as a capability that leads to an outcome, and write it to answer a question that buyers ask. Highlights are a good place for the longer, conversational phrasing that customers use when they search.</li><li>For the listing title, use the solution name plus what it does, in title case, without special characters. For the brief description, state what the solution does, name one differentiator, and list the Salesforce products that it works with. Put that information in the first 160 characters.</li><li>Make the search engine optimization (SEO) title fewer than 55 characters, and give it one clear message. A long title gets truncated before it can be used as a title link or a citation.</li><li>Avoid keyword stuffing. If you pack your listing with too many or unrelated keywords, it's difficult for customers to understand the value it provides. Plus, it negatively affects the machine learning algorithms.</li><li>Review the keywords that drive your listing activity by using Marketplace Analytics visualizations. These visualizations help you determine the keywords that are associated with the highest number of tile, video, and demo views. To gauge engagement, regularly review your analytics and improve your solution.</li></ul>|
|Semantic Meaning|<ul><li>In the details of your listing, use descriptive text that reflects how customers search for solutions. Semantic search aims to understand the intent behind search queries and helps customers discover solutions even if they don't use exact keywords.</li></ul>|
|Categories and Industries|<ul><li>On independent software vendor (ISV) listings, assign up to three categories and your supported industries, because buyers filter on them.</li></ul>|
|Trust Score|<ul><li>Encourage customers to rate and review your listing to boost its trust score, as higher ratings contribute to better rankings.</li></ul>|
|Listing Media|<ul><li>Include screenshots, graphic tiles, a video, and a demo to attract more trials of your listing. Media that resonates with the target audience increases engagement.</li><li>Add a caption to every image. Write each caption as a full sentence that states what the image shows.</li></ul>|

Maintaining a strong search position takes ongoing effort. All search factors work together, and can change over time. Periodically review your listing's keywords, content, and analytics so that they contribute to machine learning. Make updates to those factors that you control.

## How Does My Listing Appear Outside AgentExchange?

AgentExchange search, Google title links and snippets, and the answers that AI assistants give all draw on the same listing text. Because they read the same text, you don't need a second version for SEO. Write one version clearly for customers, and it works for all three.

Put quotable facts in the fields that assistants can read: the title, SEO title, tagline, and brief description. Front-load what the solution does, which Salesforce products it works with, and its category. Add FAQs to the full description, and publish numeric pricing. Put other key facts, such as setup time and results, in text on your listing, not only in images. Most AI crawlers can't read text in images. Add a caption to every image, and write each caption as a full sentence that states what the image shows.

For more detail, see [How to Get Your AgentExchange Listing Cited in AI Answers](https://appexchange.salesforce.com/learn/agentexchange-listing-optimization-get-found-in-ai-search) on AgentExchange Learn.

## How Can I Measure the Results of Listing Changes?

To see whether a change to your listing helps, compare your Marketplace Analytics data before and after you make the change. To identify leads that come from AgentExchange, look for leads whose Lead Source contains SFDC. Periodically ask AI assistants about your solution and check whether their answers are accurate.

Review and refresh your listing text every 3 to 6 months, because features, prices, and review counts change.

**See Also**  


-   [Collect AgentExchange Leads](https://developer.salesforce.com/docs/platform/isvforce/guide/appexchange-leads-intro.md)
-   [Measure Listing Performance with AgentExchange Marketplace Analytics](https://developer.salesforce.com/docs/platform/isvforce/guide/partner-dashboard-overview.md)
-   [How to Get Your AgentExchange Listing Cited in AI Answers](https://appexchange.salesforce.com/learn/agentexchange-listing-optimization-get-found-in-ai-search)

