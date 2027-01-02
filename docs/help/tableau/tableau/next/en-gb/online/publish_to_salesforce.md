---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: daf61681e0a67cde2b044b35dca85418c12c703baebb7cb1f4724c61e4911130
title: Publish Views to Salesforce
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/online/publish_to_salesforce.md
canonical_url: https://help.tableau.com/v0.0/online/en-gb/publish_to_salesforce.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bc2c4d238e1a331cc4676853c4b3fa4c1577b582dbd61d85aaf3e3eace355d5a
description: Publish Tableau views to a Salesforce CRM Analytics app or Lightning page.
products:
  - Tableau Cloud
  - Tableau Server
---
[Skip to main content](#main-content)

# Publish Views to Salesforce

Bring your views from Tableau Cloud or Tableau Server right to your Salesforce ecosystem by publishing views to a CRM Analytics app or Salesforce Lightning page.

For more information, see [Publish Tableau Content to CRM Analytics](https://help.salesforce.com/s/articleView?id=sf.bi_publish_tableau_online.htm&language=en_US&type=5) in Salesforce Help.

## Prerequisites

See a complete list of [prerequisites](https://help.salesforce.com/s/articleView?id=sf.bi_tableauviews_setup_prereq.htm&type=5) in Salesforce Help, including required licences, account setup, and permissions.

## Publish a view to Salesforce

Select one or more views, including dashboards, sheets and stories. Then, choose a destination from a list of CRM Analytics apps to which you have access to edit or manage.

1. Select the view that you want to publish to Salesforce.

**Note**: You can select a maximum of 25 views at a time to publish to Salesforce.

3. For Actions, select Publish to Salesforce.
4. Select the Salesforce credentials that you want to use for publishing.
5. Select the destination app that you want to publish to. You can only see apps that you can edit or manage with the signed-in Salesforce user.
  
![Publish to Salesforce dialog showing the list of apps that you can choose from.](/tableau/next/en-gb/online/en-gb/Img/publish-to-salesforce-dialog.png)  
9. Click Publish.

## Who can see the published view in Salesforce?

When you publish a view to Salesforce, anyone with access to the selected CRM Analytics app or Lightning page can see that the content exists. However, only those signed in with existing Tableau permissions can see the view.