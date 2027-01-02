---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0d4fe02e896f7b41d831c8fdcf95d46fa4c35de871ff87ab9566cf928334653e
title: Modifying Global Templates
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/guides/campaign-development/templates/modifying-global-templates.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/guide/modifying-global-templates.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 962e285dd3fbc7fa261b6d7b186a2556f64af37308e3e4d07fb98f4f9d5d8feb
products:
  - Salesforce Personalization
---
# Modifying Global Templates

Developers can leverage existing global templates via the Global Templates tab in the Visual Editor to create reusable templates that enable marketers to deliver messages based on behavioral triggers. This guide takes you through modifying the Marketing Cloud Personalization "Global Template: Slide-in With Call-To-Action", and its associated use cases.

## Slide-in With Call-To-Action Global Template

Using the "Slide-in With Call-To-Action" global template, you can deliver attention-grabbing slide-in messages that include a CTA to customers and prospects. You can choose from various trigger options, such as time on page, scroll depth, and inactivity, that determine when the message is supposed to appear.

### Template Configuration

The following steps describe how to configure the Slide-in With CTA global template.

1. In your sitemap, include content zones to target the "Slide-in With Call-To-Action" template. Consider the following when determining your content zone.

   - This template does not replace the selected content zone/selector.
   - This content zone must be present on all pages where the template is supposed to render.
   - Personalization JS can render one campaign per content zone and renders the campaign with the highest priority.

   **note:** As a best practice, create a unique global content zone, such as `global_slide_in`, as shown in the following sample code.

   ```javascript
   const config = {
     global: {
       contentZones: [{ name: "global_slide_in", selector: "body > div.category-menu" }],
     },
   };
   ```

2. Clone the Slide-in With CTA template global template and name it. By default, the cloned template is named `[CLONED] Global template name`.
3. Under **Template Settings**, apply the content zone (or content zones) added during site mapping to the template using the **Content Zones in Template** selector.

   ![Content Zones in Template selector in Template Settings](https://developer.salesforce.com/media/campaign-development/content-zone-selector.png)

4. **_Optional:_** In the **Serverside Code** tab, configure what is shown or made available in the template to the business user. For example, you can add additional scroll depth percentage options that the business user can select from when they're configuring the campaign. The following image illustrates how you can set scroll depth percentages in the **Serverside Code**.

   ![Trigger Options](https://developer.salesforce.com/media/campaign-development/trigger-options.png)

5. **_Optional:_** Configure the look and feel of the slide-in based on business requirements using template handlebars and CSS. The following unique styling options are available for the Slide-In With Call-To-Action template.

   - `animation-duration`: Determines the time in seconds for the slide-in animation to complete
   - `keyframes`: Determines the starting and ending position of the slide-in animation (the direction from which the slide-in slides in).

   The following code depicts example CSS that styles the slide-in element and handlebars that animate it to slide in from the left side of the page.

   ```css
   #evg-slide-in-with-cta {
     position: fixed;
     z-index: 1000000;
     top: auto !important;
     left: 5%;
     bottom: 10vh !important;
     right: auto;
     width: 300px;
     height: 300px;
     border: 1px solid #000;
     color: #fff;
     background-color: #000;
     font-family: inherit;
     animation-name: slideInDesktopMessage;
     animation-duration: 1s;
   }

   @keyframes slideInDesktopMessage {
     from {
       left: -90%;
     }
     to {
       left: 5%;
     }
   }
   ```

   The preceding code slides in the main template element from the left side (-90% to 5%) of the page.

   ![Slide-in animation from the left side of the page](https://developer.salesforce.com/media/campaign-development/slide-in-left.gif)

   The following code depicts example CSS that styles the main template element so that it animates it to slide in from the right side of the page.

   ```css
   #evg-slide-in-with-cta {
     position: fixed;
     z-index: 1000000;
     top: auto !important;
     right: 5%;
     bottom: 10vh !important;
     left: auto;
     width: 300px;
     height: 300px;
     border: 1px solid #000;
     color: #fff;
     background-color: #000;
     font-family: inherit;
     animation-name: slideInDesktopMessage;
     animation-duration: 1s;
   }

   @keyframes slideInDesktopMessage {
     from {
       right: -90%;
     }
     to {
       right: 5%;
     }
   }
   ```

   The preceding code slides in the slide-in element from the right side (-90% to 5%) of the page.

   ![Slide-in animation from the right](https://developer.salesforce.com/media/campaign-development/slide-in-right.gif)

   **note:** To prevent unwanted jumps in the slide-in animation, ensure that the position of the slide-in aligns with the end of the slide-in's animation.

6. To save and publish the template, click **Save** and then click **Publish**.

   **note:** A business user can only reference published templates in a campaign.
