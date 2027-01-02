---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 19b48bd3311a8c2ff2378fb4bca5f9a0aa6992e906d45248a5b736a8beae4610
title: Add Viz Extensions to Your Worksheet
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/public/desktop/viz_extensions.md
canonical_url: https://help.tableau.com/current/public/desktop/en-gb/viz_extensions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: eb5ca133935f244d1740e3d11dd299cdf776f4fe4456ced049923ee915d62d2f
description: Add Viz Extensions to a worksheet to extend visual capabilities.
products:
  - Tableau Cloud
  - Tableau Server
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Add Viz Extensions to Your Worksheet

Viz Extensions are web applications that can extend the native visual capabilities of Tableau. Viz Extensions give users the ability to interact with custom viz types on their worksheets.

Tableau Extensions expand worksheet functionality with the help of web applications created by Tableau, Tableau Partners and third-party developers in our community. If you're a developer and want to create your own extensions, see the [Tableau Extensions API](https://tableau.github.io/extensions-api/) documentation on GitHub.

A Viz Extension is similar to a [dashboard extension](https://help.tableau.com/current/pro/desktop/en-gb/dashboard_extensions.htm?_gl=1*uu9rzu*_ga*MTY0NjQ4Mjc3NS4xNzA3NzcyMzUx*_ga_8YLN0SNXVS*MTcxMjE2NjcxNC41NC4xLjE3MTIxNzA1MzUuMC4wLjA.) in that it's a web application that is hosted on the [Tableau Exchange.](https://exchange.tableau.com/en-us/) It's different from a dashboard extension in that you add it to a worksheet while building the viz, rather than adding it to a dashboard as an object.

## Add a Viz Extension to a worksheet

There are two ways to add a Viz Extension to your worksheet via the Marks card. If you've already downloaded it through the Tableau Exchange, you can add it as a local file. Or you can download it from the Tableau Exchange in the flow of authoring your Viz.

### Add a Viz Extension as a local file

If you've already selected and downloaded a Viz Extension from the Tableau Exchange, it will be saved on your computer as a .trex file.

1. Open a Tableau workbook and connect to your data source.
2. In a worksheet, on the Marks card, expand the Mark type drop-down menu.
3. Under Viz Extensions, select Add Extension.  
      
    ![Marks card drop-down menu with Viz Extensions option.](/tableau/current/en-gb/public/desktop/en-gb/Img/viz_ext_marks_AddExt.png)
4. In the Add an Extension dialog box that appears, select Access Local Viz Extensions.  
      
    ![Add an Extension dialog box with the option to Access Local Viz Extensions.](/tableau/current/en-gb/public/desktop/en-gb/Img/viz_ext_addlocal.png)
5. Navigate to and open the saved .trex file.
6. If prompted, allow or deny the Viz Extension access to data in the workbook.

The Viz Extension loads in the view, and the mark type changes to the name of the Viz Extension.

### Add a Viz Extension while authoring your viz

If you haven't already selected and downloaded a Viz Extension, you can do so in the flow of authoring a viz.

1. Open a Tableau workbook and connect to your data source.
2. In a worksheet, on the Marks card, expand the Mark type drop-down menu.
3. Under Viz Extensions, select Add Extension.  
      
    ![Marks card drop-down menu with Viz Extensions option.](/tableau/current/en-gb/public/desktop/en-gb/Img/viz_ext_marks_AddExt.png)
4. In the Add an Extension dialog box that appears, select the Viz Extension that you'd like to load onto your worksheet. In this example, we're loading a Sankey diagram built by Tableau.  
      
    ![Add an Extension dialog box to search for and add an extension from the Tableau Exchange.](/tableau/current/en-gb/public/desktop/en-gb/Img/viz_ext_addext.png)
5. If prompted, allow or deny the Viz Extension access to data in the workbook. For more information, see Data security, Network-enabled and Sandboxed extensions.
6. Select Open.  
      
    ![Tableau Exchange description page for the Sankey diagram, developed by Tableau.\]](Img/viz_ext_exchange.png)

The Viz Extension loads in the view, and the mark type changes to the name of the Viz Extension.  
  
![Marks card drop-down menu with the Sankey extension magnified in the Viz Extensions section.](/tableau/current/en-gb/public/desktop/en-gb/Img/viz_ext_add_sankey.png)

## Use the Marks card to encode your marks

Drag fields onto the encoding boxes on the Marks card to build the viz. The Mark encoding boxes and formatting options are determined by the developer. Check the extension description on the Tableau Exchange for information on the Viz Extension you're loading.

To follow along with the Sankey extension, follow these encoding instructions:

The Sankey extension is built to use extension-specific encoding for **Levels** and **Links**. These can be used with the built-in Marks encoding boxes Tooltip and Details to build the Sankey on the worksheet.

- **Level** - Sankey levels represent the categorical dimensions that are related by the Sankey. In this extension, you can include up to 5 discrete dimensions as levels.
- **Link** - Sankey links connect the categories across the Sankey. This encoding will size the width of each link based on a numeric measure.

## Manage workbook extensions

Starting in Tableau 2026.2, you can view, delete or replace all the extensions used across your workbook from one location.

To manage your extensions:

1. From the toolbar, select Analysis, and then Manage Workbook Extensions.  
      
    ![An Analysis drop-down menu displaying various settings and a highlighted Manage Workbook Extensions option.](/tableau/current/en-gb/public/desktop/en-gb/Img/vizext_manageextensions.png)
2. In the Manage Workbook Extensions dialog, select the extension you want to manage.  
      
    ![A Manage Workbook Extensions dialog window displaying selected Sankey extension details.](/tableau/current/en-gb/public/desktop/en-gb/Img/vizext_manageextension_dialog.png)
3. Choose one of the following actions:
    
    **Delete the extension**: Select Delete to remove the extension from your workbook. You can see where the extension is currently in use on the Workbook Extensions dialog. Deleting an extension removes it from all worksheets, dashboards and stories. Visualisations using the extension change to the Automatic mark type on the Marks card.
    
    **Replace the extension:** Select Replace to switch to a different extension. Choose the extension you want to switch to and select Confirm. Replacing an extension replaces every instance of the extension across the entire workbook. Tableau tries to preserve your settings where possible, but settings can be different between extensions or versions.
4. When you finish making updates, select OK.

Note: If your workbook doesn’t contain any extensions, the dialog box shows a ‘No extensions in this workbook’ message.

## Ensure that extensions are allowed on Tableau Cloud

If you're not able to add a Viz Extension, check to see if extensions have been allowed on your site. A Tableau administrator must allow extensions to run on a site and add Network-enabled extensions to an allow list. Administrators should only allow extensions that you have tested and trust.

To learn more about adding Network-enabled extensions to an allow list, see [Tableau Help: Change the default settings for a site.](https://help.tableau.com/current/server/en-gb/dashboard_extensions_server.htm#change-the-default-settings-for-a-site)

### Data security, Tableau Trusted extensions and network-enabled extensions

Extensions are web applications that come in two standards:

- _Tableau Trusted extensions_ have been specifically reviewed by and deployed on Tableau-managed hosts. These include extensions developed and managed by Tableau, extensions built by Tableau Exchange Partners and deployed with Tableau’s extension review and host service, and extensions within our legacy sandboxed extension host.
- _Network-enabled extensions_ are hosted by a third-party host. These extensions allow developers to manage the delivery of their extensions without the mediation of Tableau. These include extensions that partners manage directly to provide better production support, extensions that are hosted and deployed within your local network, and extensions that require communication with third-party services outside of Tableau.

Before you allow a network-enabled extension, be certain that you trust the developer and website that hosts it. You can find information on the URL where the extension is hosted and which type of data access the developer is requesting on the Manage Workbook Extensions dialog.  
  
![A Manage Workbook Extensions dialog window displaying a highlighted extension details section.](/tableau/current/en-gb/public/desktop/en-gb/Img/vizext_manageextension_dialog_magnified.png)

By default, extensions use the HTTPS protocol, which guarantees an encrypted channel for sending and receiving data and ensures some privacy and security. For more information about data security when using extensions, see [Extension Security - Best Practices for Deployment](https://help.tableau.com/current/server/en-gb/security_extensions.htm).

### Allow or deny a network-enabled extension

By default, network-enabled extensions must request permission to run. This permission dialog will provide information about the third-party server it is hosted from and data access level that the extension requires. We recommend you review this information before allowing an extension to run.

Extensions typically access visible data in a view. An extension may request deeper data access in the workbook when it requests “Full Data Access”. This can include access to full underlying data, table and field names from data sources, and information about data source connections. Before allowing the extension to run in the workbook, you should review the declared information in the extension permission dialog and decide whether you want to allow or extension to run, or deny it from running, and access this data.

### Reset data access for your network-enabled extension

If you choose deny instead of allow on the extension permission dialog, the extension will not load onto your worksheet. If you trust the extension and want to allow access, you can reset permissions by adding the same viz extension into the workbook again, which will reload the permission prompt dialog.

### Make sure that the extension has permissions to access the workbook or view

If you publish a workbook that contains an extension, make sure that the extension has access to the visible data in the view. The visible data is also known as the summary data. To grant this access on Tableau Server or Tableau Cloud, be sure the workbook or view allows permission to Download Summary Data. The extension doesn't download your data. The extension just requires permission so it can interact with the data in the view.

Depending upon whether you selected to show sheets as tabs when you published the workbook, you set the permission to Download Summary Data at either the workbook or view level. If the sheets weren't shown as tabs, you set the permission at the view level.

If you publish the workbook or view to Tableau Public, the extension also requires access to the visible data. To grant permission, open Settings and select Allow Access.

## Ensure that JavaScript is enabled in Tableau Desktop

Viz extensions interact with data using the Tableau Extensions API library, a JavaScript library. If you want to use extensions, be sure that JavaScript is enabled in the security settings:

Choose Help > Settings and Performance > Set Dashboard Web View Security > Enable JavaScript.

## Get support for third-party and Tableau partner-built Viz Extensions

Third-party and Tableau partner-built extensions aren’t supported directly by Tableau. However, if you need help, some extension developers provide a link to the Developer Website, where you can go for support.

To get help:

1. Look for the Developer Website link on the Manage Workbook Extension dialog or on the extension description page in Tableau Exchange.
2. Locate the ID and version of the extension within the Manage Workbook Extension dialog. Providing these details to the developer is essential for troubleshooting, as it confirms whether an outdated version is being used and helps pinpoint the source of the problem.
3. Contact the extension’s developer directly through the Developer Website.

For questions regarding the Extensions API, we encourage developers to share questions and seek help through the [DataDev Slack Channel](https://tableau-datadev.slack.com/archives/CHJ9BHKG9), or the [submit an issue on GitHub](https://github.com/tableau/extensions-api/issues) for the Extension API.