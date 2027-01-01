---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 02a8e10e67bac9fc181c31b5444c473627f6276e455e9778cf9593773f30d22e
title: Integration Basics for Salesforce Suites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/connect_external_apps.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.connect_external_apps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 28e8920ace2218d93138ff78affe420043de9f9d3835b617b6a8d674414ecf2a
description: "Salesforce Suites is built on a simple idea: Your business runs smoother when everything you need lives under one roof, especially your data. But what about the external apps your business relies on, like accounting and project management tools? Salesforce prebuilt integrations bridge that gap by bringing your external app data into your Suites workspace and eliminating siloed data."
products:
  - Cross Cloud
release: "264"
---
# Integration Basics for Salesforce Suites

Salesforce Suites is built on a simple idea: Your business runs smoother when everything you need lives under one roof, especially your data. But what about the external apps your business relies on, like accounting and project management tools? Salesforce prebuilt integrations bridge that gap by bringing your external app data into your Suites workspace and eliminating siloed data.

Powered by MuleSoft and Flows, our prebuilt integrations act as a digital bridge that connects Salesforce Suites with other apps that you use to run your business, such as QuickBooks Online and Jira. Our integrations automatically and securely move the data for you, so there's no more copying and pasting information between different systems. And data flows both ways—when you make a change in Salesforce or your external app, both systems update instantly. Your business data remains in sync and all together in one place.

## How Salesforce Suites Connect to Your External Apps

To integrate external apps with Salesforce Suites, three distinct elements work together to move data between the systems.

- The **connector** element does the heavy lifting by handling the complex code needed to link your apps. While the connector lets Salesforce talk to an external app, you still authenticate your credentials to complete the link between the two systems. Salesforce provides prebuilt connectors for the apps that you use, like Zendesk, HubSpot, and Google Sheets.
- The **connection** element authenticates your external app account information. It's where you log in or enter your credentials to create a safe, authorized link between your Salesforce system and an external app account.
- The **flow** element, which consists of trigger and action logic, determines exactly when and how data moves between your systems. For example, the flow is what says, "Whenever an opportunity moves past the negotiation phase, create a corresponding customer in QuickBooks Online."
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-easy-264-0-0-production-enus/7638e939-fc89-49c3-8082-595abccf7b47/images/icon_note.png)
    
    Note Salesforce provides template flows for apps such as Google Sheets, HubSpot, Jira, QuickBooks Online, and Zendesk. For apps without templates, you build the flows yourself.

To summarize: The connector provides the capability, the connection provides the authorization, and the flow provides the logic to transfer data.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-easy-264-0-0-production-enus/7638e939-fc89-49c3-8082-595abccf7b47/images/icon_note.png)

Note Prebuilt integrations sync only new or modified data between systems. Have existing data to bring along? No problem. A quick, one-time import with familiar tools like Salesforce Data Loader or CSV file import can get the job done. See [Setup Best Practices](https://help.salesforce.com/s/articleView?id=xcloud.easy_setup_practices.htm&release=264.0.0&type=5 "Get your Salesforce org ready for your team, even if you’re new to Salesforce or customer relationship management. Import contacts, connect email accounts, manage sales paths, and invite new users.").

## Prebuilt Connectors, Flow Templates, and the Guided Wizard

Salesforce provides prebuilt connectors that take the technical guesswork off your plate. All you do is create the corresponding flow. As an added benefit, for the most popular external apps, Salesforce provides prebuilt flow templates and a guided wizard to make the integration process even easier.

- **Prebuilt flow templates** are ready-to-use flows that come with all the triggers, actions, and parameters already built in to move data between Salesforce and your external apps. For example, for Jira, a template flow creates a Jira issue when you open a Salesforce case and updates that issue when you modify the case. You can even create custom fields if needed.
    
    ![Example prebuilt flow template](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-easy-264-0-0-production-enus/7638e939-fc89-49c3-8082-595abccf7b47/easy/images/suites_automations_prebuilt_flow_template.png)
    
    ![Example flow components](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-easy-264-0-0-production-enus/7638e939-fc89-49c3-8082-595abccf7b47/easy/images/suites_automations_prebuilt_flow_components.png)
- The **guided wizard** acts as a digital assistant that takes you through the integration setup and assembly process step by step. It helps you choose an appropriate flow template, guides you through secure login to your external account, and shows you how to fill in your flow settings and data fields.

Prebuilt flow templates and the guided wizard are available for these apps.

- Google Sheets
- HubSpot
- Jira
- QuickBooks Online
- Zendesk

## Accessing Prebuilt Connectors in Salesforce Suites

To access prebuilt connectors powered by MuleSoft, go to the Suites Home page and open the Automation app.

![Automation app](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-easy-264-0-0-production-enus/7638e939-fc89-49c3-8082-595abccf7b47/easy/images/suites_automations_app.png)

From there, you have two options: the Automation - Home tab or the Automation - Integrations tab. Both offer similar starting points, but the Integrations tab shows you all the connections that you already set up.

![Automation - Home tab](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-easy-264-0-0-production-enus/7638e939-fc89-49c3-8082-595abccf7b47/easy/images/suites_automations_app_home.png)

To add a new connection to an external app, see [Connect Your External Apps to Salesforce Suites](https://help.salesforce.com/s/articleView?id=xcloud.add_a_connection.htm&release=264.0.0&type=5 "Before you can sync your data between Salesforce and external apps, establish a connection to the app.").

## Considerations

Before you set up your integrations, keep these Salesforce Suites allowances and limits in mind.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Salesforce Suites Allowances and Limits">
        <caption>Salesforce Suites Allowances and Limits</caption>
        <colgroup>
          <col style="width:28.57142857142857%">
          <col style="width:71.42857142857143%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12809e197">Consideration</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12809e200">Details</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d12809e197 ">Saved connections</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d12809e200 ">You can save up to 2 connections. To save more, delete a connection or upgrade
              to Enterprise Edition or higher. You also need the MuleSoft add-on. For details, see
              our <a href="https://www.salesforce.com/sales/pricing/" target="_blank">Sales Pricing</a> page.</td>

          </tr>
          <tr class="">
            <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d12809e197 ">Active flows</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d12809e200 ">You can activate up to 2 flows. To activate more, deactivate a flow or upgrade
              to Enterprise Edition or higher. You also need the MuleSoft add-on. For details, see
              our <a href="https://www.salesforce.com/sales/pricing/" target="_blank">Sales Pricing</a> page.</td>

          </tr>
          <tr class="">
            <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d12809e197 ">Monthly flow runs</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d12809e200 ">
              <p>Starter Suite allows up to 2,500 flow runs per month.</p>
              <p style="margin-bottom:0;">Pro Suite allows up to 5,000 flow runs per month.</p>
            </td>

          </tr>
        </tbody>
      </table>