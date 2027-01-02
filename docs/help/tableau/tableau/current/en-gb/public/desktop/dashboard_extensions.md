---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7976be785730efe180791bb770fb74fec382071afaefaebbe9074e0fd3e4fafd
title: Use Dashboard Extensions
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/public/desktop/dashboard_extensions.md
canonical_url: https://help.tableau.com/current/public/desktop/en-gb/dashboard_extensions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ad5b8a6dd672c805e971bef64f713dc2ea9bd646bddabbf61f7e3bc4c0bb8edf
description: Add and configure dashboard extensions to expand dashboards with third-party web applications.
products:
  - Tableau Cloud
  - Tableau Server
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Use Dashboard Extensions

Extensions let you add unique features to dashboards or directly integrate them with applications outside Tableau. Adding extensions is easy; you incorporate them into dashboard layouts just like other dashboard objects.

Extensions expand dashboard functionality with the help of web applications created by third-party developers. If you're a developer and want to create your own extensions, see the [Tableau Extensions API documentation](https://tableau.github.io/extensions-api/) on GitHub.

**Note**: Tableau administrators can turn off dashboard extensions for [Tableau Desktop](https://help.tableau.com/current/desktopdeploy/en-gb/desktop_deploy_setting_changes.htm#dashboard_extensions), [Tableau Server](https://help.tableau.com/current/server/en-gb/dashboard_extensions_server.htm) and [Tableau Cloud](https://help.tableau.com/current/online/en-gb/dashboard_extensions_server.htm).

## Add an extension to a dashboard

1. In a Tableau workbook, open a dashboard sheet.
2. From the Objects section, drag Extension to the dashboard.
    
    ![Arrow showing how to add an extension to a dashboard.](/tableau/current/en-gb/public/desktop/en-gb/Img/dashboard_extension_add.png)
3. In the “Add an Extension” dialog box, do either of the following:
    
    - Search for and select an extension.
    - Click Access Local Extensions, and navigate to a .trex file you previously downloaded.
4. If prompted, allow or deny the dashboard extension access to data in the workbook. For more information, see [Data security, Tableau Trusted and network-enabled extensions](#Data).
    
    If you allow access, follow any on screen instructions for configuring the extension.
    
    **Note:** If you're using Tableau Server or Tableau Cloud, Extension objects will appear blank in prints, PDFs and images of dashboards (including images in subscription emails).

### Configure a dashboard extension

Some dashboard extensions provide configuration options that let you customise features.

1. Select the extension in the dashboard, and from the drop-down menu in the upper-right corner, choose Configure.
2. Follow the on-screen instructions to configure the extension.
    
    ![Context menu to configure an extension on a dashboard.](/tableau/current/en-gb/public/desktop/en-gb/Img/dashboard_extension_configure.png)

### Reload a dashboard extension

If a dashboard extension becomes unresponsive, you might need to reload it, which is similar to refreshing a web page in a browser.

1. Select the extension in the dashboard, and from the drop-down menu in the upper-right corner, choose Reload.
    
    The dashboard extension is refreshed and set to its original state.
2. If reloading the extension fails to return it to a usable state, try removing it from the dashboard and adding it again.

## Data security, Tableau Trusted and network-enabled extensions

Extensions are web applications that come in two standards:

- _Tableau Trusted extensions_ have been specifically reviewed by and deployed on Tableau-managed hosts. These include extensions developed and managed by Tableau, extensions built by Tableau Exchange Partners and deployed with Tableau’s extension review and host service, and extensions within our legacy Sandboxed extension host.
- _Network-enabled extension_s are hosted by a third-party host. These extensions allow developers to manage the delivery of their extensions without the mediation of Tableau. These include extensions that partners manage directly to provide better production support, extensions that are hosted and deployed within your local network, and extensions that require communication with third-party services outside of Tableau.

Before you allow a network-enabled extension, be certain that you trust the developer and website that hosts it.

By default, extensions use the HTTPS protocol, which guarantees an encrypted channel for sending and receiving data and ensures some privacy and security. For more information about data security when using dashboard extensions, see [Extension Security - Best Practices for Deployment](https://help.tableau.com/current/server/en-gb/security_extensions.htm).

### Allow or deny a network-enabled extension

By default, network-enabled extensions must request permission to run. This permission dialog will provide information about the third-party server it is hosted from and data access level that the extension requires. We recommend you review this information before allowing an extension to run.

Extensions typically access visible data in a view. An extension may request deeper data access in the workbook when it requests “Full Data Access”. This can include access to full underlying data, table and field names from data sources, and information about data source connections. Before allowing the extension to run in the workbook, you should review the declared information in the extension permission dialog and decide whether you want to allow or deny the extension to run and access this data.

If you're viewing a dashboard with an extension that requires full data access, and that access has been denied, a message appears in place of the extension. If you trust the extension and want to use it, you can reset permissions and allow the extension to run.

![Context menu to reset permissions for an extension on a dashboard.](/tableau/current/en-gb/public/desktop/en-gb/Img/dashboard_extension_reset_perms.png)

1. Select the extension in the dashboard, and from the dropdown menu in the upper-right corner, choose Reset Permissions.
2. Click either Allow to let the extension run and access data, or Deny to prevent the extension from running.

### Ensure that JavaScript is enabled in Tableau Desktop

Dashboard extensions interact with data using the Tableau Extensions API library, a JavaScript library. If you want to use extensions, be sure that JavaScript is enabled in the dashboard security settings:

Choose Help > Settings and Performance > Set Dashboard Web View Security > Enable JavaScript.

## Ensure that extensions run on Tableau Cloud or Tableau Server

You can add extensions to workbooks that you publish from Tableau Desktop or directly in the web-authoring mode of Tableau Cloud and Tableau Server. A Tableau administrator must allow extensions to run on a site and add Network-enabled extensions to a safe list. Administrators should only allow extensions that you have tested and trust.

If you want to use a dashboard extension on Tableau Cloud or Tableau Server, direct your administrator to [Manage Dashboard Extensions in Tableau Cloud](https://help.tableau.com/current/online/en-gb/dashboard_extensions_server.htm) or [Manage Dashboard Extensions in Tableau Server](https://help.tableau.com/current/server/en-gb/dashboard_extensions_server.htm).

### Make sure that the extension has permissions to access the workbook or view

If you publish a workbook that contains an extension, make sure that the extension has access to the visible data in the view. The visible data is also known as the summary data. To grant this access on Tableau Server or Tableau Cloud, be sure the workbook or view allows permission to Download Summary Data. The extension doesn't download your data. The extension just requires permission so it can interact with the data in the view.

Depending upon whether you selected to show sheets as tabs when you published the workbook, you set the permission to Download Summary Data at either the workbook or view level. If the sheets weren't shown as tabs, you set the permission at the view level.

If you publish the workbook or view to Tableau Public, the extension also requires access to the visible data. To grant permission, open Settings and select Allow Access.

### Supported web browsers for Sandboxed extensions

Sandboxed extensions run in all browsers supported by [Tableau Server](https://www.tableau.com/en-gb/products/techspecs#server) and [Tableau Cloud](https://www.tableau.com/en-gb/products/techspecs#online) except Internet Explorer 11.

### Supported versions of Tableau Server for Sandboxed extensions

You can use Sandboxed extensions in Tableau Server 2019.4 and later.

## Get support for third-party and Tableau partner-built dashboard extensions

Tableau Partner-built and third-party extensions are not are not supported directly by Tableau. However, if you need help, there are a few places you can look for more information.

- Some partner pages on Tableau Exchange provide a direct **Support** link to assist you.
- Contact the extension’s creators through the **Developer Website link** in Tableau Exchange.

For questions regarding the Extensions API, we encourage developers to share questions and seek help through the [DataDev Slack Channel](https://tableau-datadev.slack.com/archives/CHJ9BHKG9), or the [submit an issue on GitHub](https://github.com/tableau/extensions-api/issues) for the Extension API.