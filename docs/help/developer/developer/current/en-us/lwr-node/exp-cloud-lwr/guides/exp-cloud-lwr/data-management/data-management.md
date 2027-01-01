---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 15482d720b31ae0bd6621729b17f941a4523d71e2918c64fe01082d5fc24303b
title: Manage Data in LWR Sites
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwr-node/exp-cloud-lwr/guides/exp-cloud-lwr/data-management/data-management.md
canonical_url: https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/data-management.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 862b5ed0b1f24bbe5dbca3cd10317e43064af578f9b783d2b5aa14e9ead7c3a3
products:
  - Experiences
---

# Manage Data in LWR Sites

Use this guide to understand how visitor engagement from your LWR sites can be sent to Data Cloud and how you can best tailor our tools to your specific needs. Data is a powerful tool in the world of site management and analytics. Understanding how your users interact with your sites helps you build detailed user profiles, create enhanced analytics, and personalize your site for the best user experience.

## Familiarize Yourself with Data Cloud

If you’re unfamiliar with Data Cloud, take some time to explore [Data Cloud Help](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud.htm&type=5).

## Turn On Data Cloud for Your Site

The Experience Cloud integration with Data Cloud automatically performs most of the setup needed for you to get started. Before you get started, perform the tasks described in [Connect Data Cloud to Your LWR Sites](https://help.salesforce.com/s/articleView?id=experience.exp_cloud_data_cloud.htm&type=5) in Salesforce Help.

## Learn About the Experience Data Layer

A data layer contains all the information captured when a user interacts with your website. The data layer is embedded as JSON in the HTML of your website. It provides a central location for user data so it can be sent to other applications and processed. The Experience Data Layer contains information about the page, the user, and behavioral data from your Experience Cloud sites. All of that data provides valuable information about how your customers interact with your site and can be sent along to other apps like Data Cloud and Google Analytics, or power products like Marketing Cloud.

**note:** Use the Experience Data Layer Object Lightning web component to populate the data layer.

## Experience Data Layer Code with Embedded JSON

```nolang

<html>
    <head>
    </head>
    <body>
        <web-runtime-app>
            <experience-data-layer-object>
                <script type="application/json" data-provider-type="site">
                    {
                        "siteId": "site-12345"
                    }
                </script>
            </experience-data-layer-object>
            <experience-data-layer-object>
                <script type="application/json" data-provider-type="page">
                    {
                        "url": "https://www.datacloud.salesforce.com",
                        "urlReferrer": "https://www.root.salesforce.com"
                    }
                </script>
            </experience-data-layer-object>
            <experience-data-layer-object>
                <script type="application/json" data-provider-type="user">
                    {
                        "guestUuid": "guest-uuid-12345",
                        "crmId": "user-id-12345"
                    }
                </script>
            </experience-data-layer-object>
            <commerce-product-list-component>
                <commerce-product-list-data-provider>
                    <experience-data-layer-object>
                        <script type="application/json" data-provider-type="catalog">
                            [
                                {
                                    "id": "product-id-12345",
                                    "type": "Product",
                                    "attributes": {
                                        "color": "blue"
                                    }
                                },
                                {
                                    "id": "product-id-54321",
                                    "type": "Product",
                                    "attributes": {
                                        "color": "orange"
                                    }
                                }
                            ]
                        </script>
                    </experience-data-layer-object>
                </commerce-product-list-data-provider>
                    <div>
                        <p>Product-1</p>
                    </div>
                <commerce-individual-product-component>
                </commerce-individual-product-component>
                    <div>
                        <p>Product-2</p>
                    </div>
                <commerce-individual-product-component>
                </commerce-individual-product-component>
            </commerce-product-list-component>
        </web-runtime-app>
    </body>
</html>

```

-   **[Confirm That Your Data Streams Are Active](https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/data-cloud-setup.md)**  


    If you connect your Experience Cloud site to Data Cloud, the connection and data streams are automatically installed in the data space that you selected during setup. Confirm that streams from your Experience Cloud connector are active.

-   **[Capture and Integrate Engagement Data](https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/data-capture.md)**  


    Experience Tag Manager is a JavaScript library that captures user-interaction events from the Experience Cloud data layer and combines them with site data to generate web events. These events are sent to other applications, such as Data Cloud or Google Analytics. Tag Manager is installed automatically when you connect your enhanced LWR sites to Data Cloud with the built-in Data Cloud integration. You can then use information you gather with Tag Manager to build behavior profiles for web visitors, audience segmentation, site personalization, or Salesforce integrations.

-   **[Tag Manager Event Reference](https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/data-event-reference.md)**  


    This guide includes the event specifications for Experience Tag Manager. Use the examples and reference to understand the structure of Experience Cloud interaction events that are mapped to the Website Engagement DMO in Data Cloud.


