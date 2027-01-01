---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 665ffb441b319eb7cb4861c688c4d4d09e5eb3163906a26b513c432509372ee4
title: Create Custom Pages in an LWR Site
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwr-node/exp-cloud-lwr/guides/exp-cloud-lwr/get-started/get-started-create-pages.md
canonical_url: https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/get-started-create-pages.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2fc58cd70141d286ba0dcec94af4a89a11132cea540f6d87c4c045c1d3c809ee
products:
  - Experiences
---

# Create Custom Pages in an LWR Site

LWR templates in Experience Cloud provide only a few key default pages, so you can create additional custom pages for your particular use case.

To create a custom page, open the Pages menu on the top toolbar in Experience Builder. Click **New Page** at the bottom of the Pages menu. See [Create Custom Pages with Experience Builder](https://help.salesforce.com/articleView?id=community_builder_create_page.htm) in Salesforce Help.

## Standard Pages

When creating custom pages, the Search standard page is available for the template and supports certain routes and URL parameters.

**note:** Some preconfigured standard pages, such as Account Management, are unsupported.

## Object Pages

Because the [recommended solutions for record page components](https://developer.salesforce.com/docs/platform/exp-cloud-lwr/advanced-customizations/advanced-custom-records.md) use the User Interface API to retrieve data, create object pages only for [Supported Objects](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_get_started_supported_objects.htm) in the User Interface API Developer Guide.

**note:** Unlike in Aura templates, there are no generic record pages. If you need record pages, you must create them for a specific object.

## Login Pages

To use the Login, Forgot Password, and Registration pages that come with the LWR templates, ensure that your site is published. In the Login & Registration tab of the Administration workspace, select **Experience Builder Page** for each page. Enter `main` for the Login page (1), `Forgot Password` for the Forgot Password page (2), and `Register` for the Registration page (3).

![Login page, Forgot Password Page, and Registration page selection.](https://developer.salesforce.com/media/exp-cloud-lwr/lwr_loginpages.png)

## Page Access & Authentication

As is the case with Aura sites, we send page metadata to the client for all routes in the site, including for guest user sessions.

**important:** For LWR sites, URL parameter validation during navigation differs from Aura sites. For example, we don’t prevent a user from accessing a record route when they don’t have permission to access that object or that particular record. We also don’t validate that URL parameters correspond to valid existing data in the org.

It’s the responsibility of the components on the page and the APIs used to enforce correct user sharing rules when retrieving data. Therefore, don’t put sensitive information on a page unless the data comes from an API that implements user access rules.

**See Also**  


-   [Pages and Components in LWR Templates](https://developer.salesforce.com/docs/platform/exp-cloud-lwr/template/template-pages.md)

