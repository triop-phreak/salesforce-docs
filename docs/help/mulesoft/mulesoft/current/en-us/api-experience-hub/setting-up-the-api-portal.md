---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d8e811b66b4924a6ac49aaf6199ef2914284bc7c7a60d45c105cf629643571fa
title: Setting Up the Portal
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/api-experience-hub/setting-up-the-api-portal.md
canonical_url: https://docs.mulesoft.com/api-experience-hub/setting-up-the-api-portal
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 36e8fcfed6a9ed664643bd73c773c940baa357880fbf1a37ce7700af45051602
description: MuleSoft Documentation Site
products:
  - API Experience Hub
latest: true
---
---
product: API Experience Hub
---

# Setting Up the Portal

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

After connecting to your Salesforce organization, the guided setup takes portal administrators
through the process of setting up the portal, including creating and styling it using out-of-the-box
templates.

You can create a new portal, use an existing portal to create the new portal, or create the portal
later. The option to create a new portal uses an existing portal that was disconnected from a
Salesforce organization. The new portal uses the styling metadata from the existing portal.
Selecting this option from the guided setup enables you to quickly set up the portal without going
through the styling process. Because you can have only one Salesforce organization per portal, the
existing portal is overwritten with the new portal for that Salesforce organization.

The guided design contains basic styling options for the Home, Catalog, and Service Details pages
with a live preview to help you visualize your portal. Each page includes a progress bar to see
where you are in the portal design process.

Styling a portal includes the following tasks:

1.  Style the Home page

    The Home page is the landing page of your portal and is also known as the Carousel. The template
    includes adding a logo, banner image, org branding, banner title, description of the portal, and
    footer configuration.

2.  Style the Catalog

    The Services page contains the collection of services in your portal and is known as the
    Catalog. The template includes customizing the colors for each service type like agents, APIs,
    LLMs, and MCP servers.

3.  Style the Service Details page

    The Service Details page displays information about a service. The template includes the name,
    type of service, owner email address, and a description of the service.

## Set Up a Portal

Set up a portal by choosing how to create the portal.

1.  From the **Set up portal** page of the guided setup, select an option to create the portal:

    1.  To create a new portal, click **Create new portal**.

    2.  To create a new portal using an existing portal’s styling selections, click **Use existing
        portal** and click **Override and create new portal**.

    3.  To create the portal at a later time, click **Set up portal later**.

## Style Your Portal

Follow the guided design and click **Next** to advance through the steps.

> [!NOTE] If you refresh the page or leave the guided design, the progress in the guided setup does
> not persist. You must complete all of the steps again.

## Before You Begin

Before styling your portal, you need the following:

- Image of your company logo

- Color scheme for the portal

- Fonts for company branding

- Image to use as a header for your portal

## Style Portal Homepage

Follow the guided steps to style the homepage:

1.  To add a company logo, drag or upload an image file to **Upload company logo**.

    The supported file formats are PNG, JPEG, SVG, and GIF.

2.  To add a banner image, drag or upload an image file to **Select banner image**.

    The supported file formats are PNG, JPEG, SVG, and GIF.

3.  To brand your org with fonts and colors, from **Customize org branding**:

    - Select a font style from the drop-down menu.

    - Select a font color for the banner image from the color picker.

    - Select a page background color from the color picker.

4.  To add a title for your portal banner, enter the title in the **Enter portal banner title** text
    box.

5.  To add a description for your portal, enter the description in the **Enter portal description**
    text box.

6.  To add footer text and a URL, enter the footer text and URL in the corresponding text boxes from
    **Configure footer**.

7.  Click **Next** to style the Catalog.

## Style Catalog

Follow the guided steps to style the Catalog:

1.  To customize the color of specific services, select a color from the color picker for the
    corresponding service type from **Customize colors**.

2.  To add a banner title for your Catalog, enter the title in the **Enter catalog banner title**
    text box.

3.  To add a description for your Catalog, enter the description in the **Enter catalog
    description** text box.

4.  Click **Next** to style the Service Details page.

## Style Service Details

Follow the guided steps to style the Service Details page:

1.  To show the service owner’s email, enable **Service Contact** from **Customize service
    information**.

2.  To show client applications on the **Service Details** page, enable **Service Clients** from
    **Customize service information**.

3.  To add a banner title to the Service Details page, enter the title in the **Enter service detail
    banner title** text box.

4.  To add a description of the Service Details page, enter the description in the **Enter service
    detail description** text box.

5.  If you’re not done styling your portal, click **Previous** to change the styling on previous
    pages.

6.  If you’re done styling your portal, click **Save changes**.

    The process of saving your styles and creating the portal can take several minutes. You can
    navigate away from the page.

## Default Settings

The following settings are set by default when the portal is created:

- Self-registration for guest users is enabled by default

- Status of the portal is active.

## Next Steps

Now that your portal is created, you can manage services by adding them to the portal, manage users,
view settings information, and disconnect a portal from the
[Manage your portal](https://docs.mulesoft.com/api-experience-hub/managing-your-portal) page.

## See Also

- [Managing Your Portal](https://docs.mulesoft.com/api-experience-hub/managing-your-portal)

- [Troubleshooting](https://docs.mulesoft.com/api-experience-hub/troubleshooting)
