---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2b498c5ef783e1048ff0436c0d3af16d588915dcaa047537ead15d62932f3195
title: Configuring Back-in-Stock Notifications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/send_back_in_stock_notifications_configurations.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.send_back_in_stock_notifications_configurations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4c8fab6042c4000d7d5c291ed460bb5f3da2928fd7c6ea9d48f6600a06f78eee
description: Use these configurations to send back-in-stock notifications.
products:
  - Cross Cloud
release: "264"
---
# Configuring Back-in-Stock Notifications

Use these configurations to send back-in-stock notifications.

## Catalog Feed

Catalog Feed from Commerce Cloud to Marketing Cloud Engagement

Use the [Marketing Cloud Connector](https://github.com/SalesforceCommerceCloud/marketing-cloud-connector) for Commerce Cloud to send a regular [catalog feed](https://github.com/SalesforceCommerceCloud/marketing-cloud-connector/blob/master/docs/4_0_AdditionalFeatures.md#navlink).

The default catalog feed configuration sends the onlineAvailability flag. However, this flag indicates that the product is set to be available online and not that it is in stock or out of stock. Override the catalog feed script to use the `getAvailabilityModel().isInStock()` method and output it in the feed.

Catalog Importing in Engagement

[Import](https://help.salesforce.com/s/articleView?id=mktg.mc_as_use_an_import_activity.htm&type=5&language=en_US) the catalog into a data extension using [Automation Studio](https://help.salesforce.com/s/articleView?id=mc_as_automation_studio.htm&language=en_US&type=5). Create a data extension using the product catalog field list described in [Einstein Recommendations Catalog Field Definitions](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_catalog_field_definition.htm&type=5&language=en_US).

If you’re using or planning to implement [Einstein Recommendations](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_personalization_builder.htm&type=5&language=en_US), you can instead use the [catalog import](https://help.salesforce.com/articleView?id=mktg.mc_pb_catalog_import.htm&type=5&language=en_US) in Engagement, setting the schedule options as appropriate. Set the import notification settings to monitor the success or failure of the import.

## Back-in-Stock Notifications

Create a Notification Sign-Up on the Product Detail Page

- Override the productAvailability.isml in a new cartridge.
- Render an alternative template if the stock is unavailable.
- Use a form to capture the notification request.
- Use a controller to handle the UI request and pass it to model.
- Use a model to invoke the b2c-crm-sync ServiceMgr to send the request to Service Cloud.

Create a Service Cloud Flow to Receive the Notification Requests

- The flow resolves the customer to a contact record or creates a contact.
- The flow creates an associated Back In Stock Notification custom object record with:
    - Master and detail relationship to the contact record
    - Product ID and SKU
    - Status of requested or sent

Use [MC Connect](https://trailhead.salesforce.com/content/learn/modules/marketing-cloud-connect) to connect Service Cloud and Engagement. Consider using a [multi-org](https://help.salesforce.com/articleView?id=mktg.mc_co_faqs_for_multi_org.htm&type=5&language=en_US) setup.

After setup, use [Contact Builder](https://trailhead.salesforce.com/en/content/learn/modules/contact-builder-implementation-basics/get-started-with-contact-builder) to configure [synchronized data sources](https://help.salesforce.com/articleView?id=mktg.mc_cab_data_integration_for_your_account_with_synchronized_data_sources.htm&type=5&language=en_US). Select only the objects and fields that you require. We recommend the contact object and the Back In Stock Notification custom object.

Depending on the configuration of your Service Cloud, sync other prerequisite objects.

Deliver Back-in-Stock Notification Emails with Engagement

Use [Content Builder](https://help.salesforce.com/articleView?id=mktg.mc_ceb_content_builder.htm&type=5&language=en_US) to create the emails. Ensure that your email is created with a link to the product display page to let customers directly access the product from their inbox.

Create a [data extension](https://help.salesforce.com/articleView?id=mktg.mc_es_create_data_extension.htm&type=5&language=en_US) to use as the [entry source](https://help.salesforce.com/articleView?id=mktg.mc_jb_data_extension.htm&type=5&language=en_US) for the journey in [Journey Builder](https://trailhead.salesforce.com/content/learn/modules/journey-builder-basics).

Use [Automation Studio](https://help.salesforce.com/articleView?id=mc_as_automation_studio.htm&type=5&language=en_US) to create an automation. Use the [SQL query](https://help.salesforce.com/articleView?id=mktg.mc_as_using_the_query_activity.htm&type=5&language=en_US) to create the audience based on the stock now being available. Ensure that the SQL query collects the required fields across the sync data extensions and product catalog [IGO\_Products](https://help.salesforce.com/articleView?id=mktg.mc_pb_integration_with_contact_builder.htm&type=5&language=en_US) (or user-created product) data extension. Ensure that the SQL query adds the contacts to the journey data extension.

Suggested fields are:Ensure that the SQL query collects only records where the status of the back-in-stock notification is requested. Append only new records into the journey data extension.

- ContactID
- EmailAddress
- SkuID
- ProductName
- ProductLink
- ImageLink
- BIS\_ID (the ID of the back-in-stock notification record from the synchronized data extension)

Create your journey using the data extension as your entry source, evaluating new record entries. Create at least two journey activity steps. The first step sends the email, and the second step updates the back-in-stock notification record status to sent. This journey prevents more than one notification from being sent for each logged request.

Configure your automation and journey to run daily after the product catalog import completes.

Use Service Cloud to [create required reports on back-in-stock notification sign-ups](https://trailhead.salesforce.com/en/content/learn/modules/lex_implementation_reports_dashboards), for example, to share with stock management.

Get insights about shopper purchases using [Google Analytics 360](https://trailhead.salesforce.com/en/content/learn/modules/google-analytics-360-integration-for-marketing-cloud).

## Related Content

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:7.6923076923076925%">
          <col style="width:92.3076923076923%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:40px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-z_solutionkits-264-0-0-production-enus/bedfc161-49b3-41eb-b9a2-38aef3b21c6a/resources-global/_corporate/images/back_icon.png" alt="Icon of an arrow that points right."></span>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Review earlier steps in this solution.</p>
              <ul>
                <li><a href="https://help.salesforce.com/s/articleView?id=xcloud.send_back_in_stock_notifications_workflow.htm&amp;release=264.0.0&amp;type=5" title="Learn how data flows through the configurations when you send back-in-stock notifications.">Back-in-Stock Notification Workflow</a></li>
                <li><a href="https://help.salesforce.com/s/articleView?id=xcloud.send_back_in_stock_notifications_design_considerations.htm&amp;release=264.0.0&amp;type=5" title="Keep these design considerations in mind when you send back-in-stock notifications.">Back-in-Stock Design Considerations</a></li>
                <li><a href="https://help.salesforce.com/s/articleView?id=xcloud.send_back_in_stock_notifications_integration_reference_implementation.htm&amp;release=264.0.0&amp;type=5" title="Integration reference implementations are developer enablement frameworks that accelerate cross-cloud integration by providing code, configuration, and implementation patterns.">Integration Reference Implementations for Back-in-Stock Notifications</a></li>
              </ul>
            </td>

          </tr>
        </tbody>
      </table>