---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d2c07c09fec9212024d9e5e85d7ca9450a6a9298c1da8d63fa1243f6453b8257
title: Personalize the URL of an Auto-Response Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/messaging_add_parameters_to_url.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.messaging_add_parameters_to_url.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4e6602d03990b889ab7ce0f8a5c261441b9a8dfa419b493095e8be13f54f2266
description: To personalize the URL being sent by an auto-response messaging component, use a placeholder. Personalizing the URL creates a dynamic experience for the end user. For example, use a placeholder to reference a language code in the URL, which presents the URL to the end user in their preferred language.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Personalize the URL of an Auto-Response Component

To personalize the URL being sent by an auto-response messaging component, use a placeholder. Personalizing the URL creates a dynamic experience for the end user. For example, use a placeholder to reference a language code in the URL, which presents the URL to the end user in their preferred language.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.messaging_editions.htm&amp;type=5&amp;language=en_US" target="_blank">View supported editions.</a></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a name="messaging_add_parameters_to_url__d1022e2451"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="messaging_add_parameters_to_url__d1022e2451" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
              <strong>This article applies to:</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced Web Chat v1, Enhanced Web Chat v2, and Bring Your Own Channel</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/crossmark.png" alt="X icon"></span>
              <strong>This article doesn’t apply to:</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced In-App Chat, Enhanced WhatsApp, Enhanced Facebook Messenger, Enhanced
              SMS, Enhanced Apple Messages for Business, and Enhanced LINE channels</td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d153010e98">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d153010e98 ">To create messaging components:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d153010e98 ">Customize Application AND View Setup and Configuration OR System Administrator</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d153010e98 ">To set up and edit Messaging channels:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d153010e98 ">Configure Messaging</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d153010e98 ">To view channels:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d153010e98 ">View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

## Understand Placeholders

There are two types of placeholders that you can use to personalize an auto-response URL.

1. Core Parameters, also known as Web Page Parameters - These parameters typically represent messaging session-related values. They’re configured in Salesforce in the Messaging Component builder under Web Page Parameters.
2. Client Page Parameters, frequently known as API parameters - These parameters typically represent page-specific or end user context, such as language or location. They’re configured on the customer’s website using JavaScript and the [Auto-Response API](https://developer.salesforce.com/docs/service/messaging-web/guide/auto-response.html).

## Use Placeholders to Personalize a URL in an Auto-Response

1. Choose a name for your parameters. In this example, we call them Language and MessagingSessionName.
2. Add each parameter name as a placeholder in your URL.
    1. A placeholder is a set of double curly braces that surround a parameter. If the parameter is called language, its placeholder would be formatted as `{{Language}}`. If the parameter is referencing a Messaging Session Name field, its placeholder would be `{{MessagingSessionName}}`.
    2. In this example, our URL looks like `https://www.example.com/{{Language}}?MessagingSessionName={{MessagingSessionName}}`.
3. Add the URL to an auto-response component in the Messaging Component Builder.
    1. From the Messaging Components page in Setup, click the name of the auto-response messaging component to open the Builder.
    2. Select **\+ Add Format**.
    3. Select **Web Page** and click **Done**.
    4. Select **Web Page** under Component Formats.
    5. In the Message Configuration section, add the text portion of your message. In this example, we select **Literal** as the Type, and enter Please take our survey! in the Text field.
    6. In the URL Configuration section, add the version of the URL that you configured in step 2. In this example, we select **Literal** as the Type and enter `https://www.example.com/{{Language}}?MessagingSessionName={{MessagingSessionName}}` in the Text field.
        
        ![Messaging Configuration and URL Configuration sections filled out in the Component Builder](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/messaging/messaging_parameters_1.png)
4. In the Display Method field, select **Pop-Up Message**.
5. If you intend to use [Auto-Responses API](https://developer.salesforce.com/docs/service/messaging-web/guide/auto-response.html) to populate the URL placeholders, set that up and skip the remaining steps.
6. Under Web Page Parameters, click **Add Parameter**. Fill in the details of your parameters.
    1. We’ll format the {{MessagingSessionName}} placeholder in the URL configuration as a core parameter. We’ll name it MessagingSessionName and then configure a corresponding Web Page Parameter by setting the Type to Object Field and then setting the Parameter to $Parameters.MessagingSession (which tells the component what object to reference), and select **Messaging Session Name** (which tells the component what field on the object to reference).
        
        ![Parameter configuration section of Auto-Response Component in Component Builder with fields filled out.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/messaging/messaging_parameters_3.png)