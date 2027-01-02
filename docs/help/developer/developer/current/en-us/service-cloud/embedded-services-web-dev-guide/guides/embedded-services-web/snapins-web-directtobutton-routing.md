---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1472a3f13f8e7c8451ff4ee9ff7896e8de86447fbaff6ed53a8c1f34674d5c70
title: Route Chats Based on Pre-Chat Responses with Direct-to-Button Routing
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/embedded-services-web-dev-guide/guides/embedded-services-web/snapins-web-directtobutton-routing.md
canonical_url: https://developer.salesforce.com/docs/service/embedded-services-web-dev-guide/guide/snapins-web-directtobutton-routing.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 685e3aeb3b286c8de66f927e522eb12a1d212cc080e24ed28fa580eda220e7da
products:
  - Service Cloud
---

# Route Chats Based on Pre-Chat Responses with Direct-to-Button Routing

Set your chat window to route chats to different chat buttons based on the customer’s pre-chat response on any and all of your pre-chat fields. Available when you upgrade your code snippet to version 4.0.

You can set a specific chat button for each option in a picklist or even for certain keywords in text fields. For example, if your customer can choose which product they own from a picklist and they select “Laptop,” you can send that chat request to a button that’s linked to the “Laptop” agent skill or Omni-Channel queue. Similarly, if your customer can describe their reason for requesting a chat in a text field, you can have it route to your “Laptop” agents if the customer enters “laptop” in that field.

If no agents are available for the button you’ve defined for a particular pre-chat field, the customer sees a dialog in the chat window to let them know that no one’s online.

The designated button ID must be from 15 to 18 characters and start with the correct prefix. If the button ID you provide doesn’t meet these requirements, the chat routes to your default button for the deployment. If the button ID you provide follows these requirements but doesn’t identify a button record in your org, the customer isn’t able to start the chat.

With a 4.0 or later snippet, the following is included and inactive.

```javascript
//embedded_svc.settings.directToButtonRouting = function(prechatFormData) {
// Dynamically changes the button ID based on what the visitor enters in the pre-chat form.
//Returns a valid button ID.
//};
```

After you’ve entered your function, remove the comment indicators to activate the function.

Let’s look at an example. Say that you want to route chats to a button with the ID `5733000000000Gq` if the user selects “Other” from a picklist in the fourth pre-chat field. You would enter the following:

```javascript
embedded_svc.settings.directToButtonRouting = function(prechatFormData) {
	if (prechatFormData[3].value === "other")
		return "5733000000000Gq";
}
```

**note:** The language on a label is set only with the `embedded_svc.settings.language` parameter, not the chat button.

