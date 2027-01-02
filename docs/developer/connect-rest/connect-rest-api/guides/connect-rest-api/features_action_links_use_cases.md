---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ecfa3646ef8d6f09bceac59c36bf5821d7e24bae478dd82a612ae2e8a17078b8
title: Action Links Use Cases
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/connect-rest/connect-rest-api/guides/connect-rest-api/features_action_links_use_cases.md
canonical_url: https://developer.salesforce.com/docs/platform/connect-rest-api/guide/features_action_links_use_cases.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3053ee96d84b14f9ec3725af366dacce38b35ea54ea513a5aee14985811e4b60
products:
  - Salesforce Platform
---
# Action Links Use Cases

Use action links to integrate Salesforce and third-party services with a feed. An action link can make an HTTP request to a Salesforce or third-party API. An action link can also download a file or open a web page. This topic contains two use case examples.

## Download Instructions and Order a Part from the Feed

Let’s imagine that a fictional 3D print shop called “BuildIt” creates an AppExchange app that uses action links to integrate with Salesforce. If a BuildIt customer has the app installed, they can go to the BuildIt website, create an account, and send posts containing action links to Salesforce that invite certain users to order parts from BuildIt. In this sample feed element posted from BuildIt customer Pam Jones to her report Jin Chang, clicking the **Download** action link downloads a file with parts information from the BuildIt website. Clicking the **Order** action link takes Jin Chang to a page on the BuildIt website to order a part.

![Order and Download action links on a feed item](https://developer.salesforce.com/media/connect-rest-api/actionlinks_order_download.png)

## Approve or Reject an Itinerary from the Feed

Suppose that you work as a developer for a fictional company called “Travel Example.” You create an app for AppExchange called “Travel Example for Salesforce.” Company A has “Travel Example for Salesforce” installed. Let’s imagine that someone from Company A goes to the Travel Example website and books an itinerary. Your Travel Example server-side code makes a Connect REST API request to post a feed item in Company A’s Salesforce org with the body text **Please approve this trip.**. The feed item also has action links with the labels **Approve** and **Reject**. The action links make HTTP requests to a REST resource on the Travel Example server to approve or reject the trip.

![Approve and Reject action links](https://developer.salesforce.com/media/connect-rest-api/actionlinks_approve.png)

To create the “Travel Example for Salesforce” app, you created action link templates in Setup that define these action links and the action link group they’re associated with. Your server-side code makes a Connect REST API request to instantiate the action link group from the template. It makes another Connect REST API request to associate the action link group with a feed item and post it.

The `Action URL`, `HTTP Headers`, and `HTTP Request Body` template fields can contain _context variables_ and _binding variables_.

You include a `{!userId}` context variable in the `Action URL` so that when a user clicks the action link in the feed, Salesforce sends the user’s ID to your server-side code to tell it who clicked the action link. Action links support a predefined set of context variables. See Use Context Variables in [Design Action Link Templates](https://help.salesforce.com/s/articleView?id=platform.action_link_group_template_design.htm&type=5) for more information.

You can create any binding variables you need in the action link template to make your code future-proof and dynamic. See Define Binding Variables in [Design Action Link Templates](https://help.salesforce.com/s/articleView?id=platform.action_link_group_template_design.htm&type=5) for more information. Your server-side code sets the binding variable values when it instantiates the action link group. You decide to use `{!Bindings.apiVersion}` so that you can release a new API version without having to update your package. You also use `{!Bindings.tripId}` so that clicking the action link approves or rejects the trip the user created.

You set the `User Visibility` field so that only one user can see the action links. You enter a value in the `Custom User Alias` field that is also a binding variable whose value your server-side code sets to the ID of the user’s manager when it instantiates the action link group.

Here’s the action link template for the **Approve** action link.

![Context variable and binding variables in Action URL field in Setup.](https://developer.salesforce.com/media/connect-rest-api/actionlinks_tripexample.png)
