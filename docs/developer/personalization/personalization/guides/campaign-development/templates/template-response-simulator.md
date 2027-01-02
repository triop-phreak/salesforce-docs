---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fb1f56ef5e57333cad47a49601e8e14afc7e835459831e6d7d0bb8e9f7a08628
title: Template Response Simulator
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/guides/campaign-development/templates/template-response-simulator.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/guide/template-response-simulator.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1fd7bfdde16f5b3fb2f25a7abc0f4c89bd635c864cfa71205cec17688e7ab738
products:
  - Salesforce Personalization
---
# Template Response Simulator

When developing a template in the Marketing Cloud Personalization UI, you can simulate a template response without leaving the development interface. You can simulate the template response for an event by providing details about the event, such as the user a campaign renders for and the current item in the event. This article outlines the components of the simulator and describes how you can leverage it to aid template development and testing.

## Simulator Components

The payload simulator is in the **Payload Preview** tab of the Template Editor and allows you to define the following components to simulate a campaign response.

- **User**: In the **User** field, you can search for any user profile in Personalization by their `userId` or username. The template response payload references the user you select in this field.
- **Current Item Type & Current Item**: These fields are only necessary if the campaign requires contextual data such as the item currently viewed, which is a common requirement for recipes like co-browse, co-buy, and similar items. You can configure a **Current Item** only after selecting the **Current Item Type**.

  ![Template Response Simulator](https://developer.salesforce.com/media/campaign-development/template-response-simulator.png)

## Simulating a Template Response

To simulate a template, do the following.

1. Enter the necessary simulator information in the **User**, **Current Item Type**, and **Current Item** fields.
2. Enter the template configuration (the information a business user would provide while constructing a campaign).

You can now view the template payload response in the **Payload Preview** section of the **Payload Preview** tab.

Since the template configuration section has the **Auto Render** checkbox selected by default, any changes made to the template configuration or within the **Simulator** pane re-renders the template response payload. If you unselect **Auto Render**, you need to click **RENDER** to refresh the template payload response every time you change any of the values in the template configuration or the Simulator pane.
