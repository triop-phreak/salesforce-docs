---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7ce5823dd929fc05420bbffd1ca9f634ed3f5ea0257130ec29f723a3bdb73b05
title: Publish Data Sources and Workbooks
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/pro/desktop/publish_overview.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-gb/publish_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e05b9981e7e1d249f1728a4e493918dfeb9d09537c098f1f5827d3d01b19d8a3
description: Overview of publishing data sources and workbooks to share your work.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Publish Data Sources and Workbooks

Suppose you create a view that exposes a new range of questions in the data you’re using, and you want to share this analysis with other people using this data. Or maybe you are your team’s Data Steward, in charge of building the data models approved for use by analysts, and meeting your organisation’s requirements for security, compliance, performance and so on.

You can share your work with the rest of your team by publishing it to Tableau Server or Tableau Cloud. After it’s published, you and your team can access it through your web browser or the Tableau mobile app. Publishing data sources can also help you to centralise data management.

### In other resources

For the steps on how to publish, see the following topics:

- [Publish a Data Source](https://help.tableau.com/current/pro/desktop/en-gb/publish_datasources.htm)
- [Comprehensive Steps to Publish a Workbook](https://help.tableau.com/current/pro/desktop/en-gb/publish_workbooks_howto.htm)
- [Upload Workbooks to a Tableau Site](https://help.tableau.com/current/pro/desktop/en-gb/upload.htm)

**Note:** If you do not have Tableau Cloud or Server, you can share analysis on Tableau Public, a free cloud service. As the name suggests, views published to Tableau Public are publicly accessible. For more information, see [Save Workbooks with Tableau Public](https://help.tableau.com/current/public/desktop/en-gb/publish_workbooks_tableaupublic.htm).

## Why publish

You can publish data sources and workbooks when you want to widen the audience for your data analysis within your organisation. By publishing you can begin to do the following:

- Collaborate and share with others
    
    Allow people in your organisation to view, interact with, download, subscribe to, share, edit and save published views, even if they do not use Tableau Desktop. Incorporate views into blog posts or websites.
- Centralise data and database driver management
    
    Create and publish data models that everyone can use. Centralised data management allows for sharing a single source for your Tableau data. All workbooks connected to the published data reflect updates to it.
    
    In addition, when you publish and connect to data on the server, people connecting to the data from Tableau Desktop do not need to install and maintain database drivers on their own computers.
- Support mobility
    
    Access your data from a different computer or location, through a web browser or the Tableau Mobile iOS app. Sign in to your organisation's Tableau Server from a private network offsite.

## What you can publish

Content types you can publish include:

- **Data sources:** You can publish data sources that others can use to build new workbooks. A data source can contain a direct (or live) connection to your database or an extract you can refresh on a schedule.
    
    For information, see [Best Practices for Published Data Sources](https://help.tableau.com/current/pro/desktop/en-gb/publish_datasources_about.htm).
- **Workbooks:** Workbooks contain your views, dashboards and stories, and data connection. You can include local resources, such as background images and custom geocoding, if they reside in a location that the server or other Tableau users cannot access.

## Who can publish

To publish to Tableau Server or Tableau Cloud, your server or site administrator must grant you the following capabilities:

- A _site role_ of Creator (formerly Publisher) on the site you're publishing to.
- View and Save capabilities set to Allowed on the project into which you publish.

If you use Tableau Desktop and are not sure whether you can publish to a server, or you are having trouble publishing, see your Tableau administrator. If you’re an administrator, see [Content Access and Ownership](https://help.tableau.com/current/server/en-gb/permissions.htm) in the Tableau Server help (or the [Tableau Cloud version](https://help.tableau.com/current/online/en-gb/permissions.htm)) for more information about site roles and permissions.

## Other articles in this section