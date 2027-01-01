---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 083f13fe96c6b3fe916b246e0df73837c485626ce11f36dbf53076c40f37fa30
title: Salesforce Files Connect
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/collab_admin_files_connect.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.collab_admin_files_connect.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3e8b7674fd10ef9c7be5a46c6bfe9cb0a372a07e0d0c1c1229ec0a4012277e32
description: With Files Connect, Salesforce users can access, share, and search external data from systems like Quip, Google Drive, SharePoint, or Box.
products:
  - Experiences
release: "264"
---
# Salesforce Files Connect

With Files Connect, Salesforce users can access, share, and search external data from systems like Quip, Google Drive, SharePoint, or Box.

- **[The Files Connect Setup Process](https://help.salesforce.com/s/articleView?id=experience.admin_files_connect_overview.htm&release=264.0.0&type=5)**  
    The setup process for Files Connect varies by external data source.
- **[Enable Salesforce Files Connect for Your Organization](https://help.salesforce.com/s/articleView?id=experience.admin_files_connect_enable.htm&release=264.0.0&type=5)**  
    Let users search and share files from external systems like Google Drive and SharePoint.
- **[Let Users and Administrators Access Files Connect Data Sources](https://help.salesforce.com/s/articleView?id=experience.admin_files_connect_perm.htm&release=264.0.0&type=5)**  
    After you enable Files Connect, give users and administrators permission to access specific external data sources from Salesforce.
- **[Create an Authentication Provider for Box](https://help.salesforce.com/s/articleView?id=experience.admin_files_connect_box_auth.htm&release=264.0.0&type=5)**  
    To use Box as an external data source, first create an authentication provider for it in Salesforce.
- **[Define an External Data Source for Box](https://help.salesforce.com/s/articleView?id=experience.admin_files_connect_box_xds.htm&release=264.0.0&type=5)**  
    Let users access their Box content from Files home, feed posts, and search.
- **[Create an Authentication Provider for Google Drive](https://help.salesforce.com/s/articleView?id=experience.admin_files_connect_google_auth.htm&release=264.0.0&type=5)**  
    To use Google Drive as an external data source, create an authentication provider for it in Salesforce. The process begins with creating a related project in the Google Developers console.
- **[Define an External Data Source for Google Drive](https://help.salesforce.com/s/articleView?id=experience.admin_files_connect_google_xds.htm&release=264.0.0&type=5)**  
    Let Chatter users access their Google Drive content from the Files tab, feed posts, and search. Salesforce supports Google documents, spreadsheets, presentations, and drawings.
- **[Create an Authentication Provider for SharePoint Online or OneDrive for Business Using Azure Portal](https://help.salesforce.com/s/articleView?id=experience.admin_files_connect_sp_online_auth.htm&release=264.0.0&type=5)**  
    To use a Microsoft cloud-based external data source, create an authentication provider for it in Salesforce and register that provider in a Microsoft Azure web application.
- **[Define an External Data Source for SharePoint Online or OneDrive for Business](https://help.salesforce.com/s/articleView?id=experience.admin_files_connect_sp_online_xds.htm&release=264.0.0&type=5)**  
    With Files Connect and Chatter, Salesforce can access content from Microsoft’s cloud-based systems.
- **[Include a Files Connect Data Source in Global Search](https://help.salesforce.com/s/articleView?id=experience.admin_files_connect_search.htm&release=264.0.0&type=5)**  
    Combine searches for Salesforce data with external data from Google Drive, SharePoint, OneDrive for Business, or Box. Developers can automate the process with supported SOQL or SOSL queries with the API.
- **[Include SharePoint Custom Properties in Search, SOQL, and SOSL Queries](https://help.salesforce.com/s/articleView?id=experience.admin_files_connect_sp_custom_props.htm&release=264.0.0&type=5)**  
    After you create an external object for a SharePoint data source, some special steps are needed to search or query any custom properties it contains.
- **[Define a Simple URL External Data Source](https://help.salesforce.com/s/articleView?id=experience.admin_files_simple_url_xds.htm&release=264.0.0&type=5)**  
    If Chatter is enabled for your organization, Salesforce can access data hosted on another web domain for use in the Files tab and feed.
- **[Considerations for Person or Group Between SharePoint and Salesforce](https://help.salesforce.com/s/articleView?id=experience.files_considerations_sharepoint_salesforce.htm&release=264.0.0&type=5)**  
    Note the limitations of two data type fields when using SharePoint Online and Salesforce.
- **[Chatter for SharePoint Is EOL](https://help.salesforce.com/s/articleView?id=experience.collab_admin_c4sp.htm&release=264.0.0&type=5)**  
    As of the Summer ’17 release, Salesforce Chatter for SharePoint reached end-of-life and is no longer supported. Chatter for SharePoint was a SharePoint plugin that let users access Chatter feeds from within SharePoint 2010. Salesforce has moved away from this solution to focus its development efforts on other user productivity capabilities. As you move away from the SharePoint plugin, there’s no need to worry about data loss. All Chatter data continues to reside securely in the Salesforce org.