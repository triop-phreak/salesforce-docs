---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bf8f06a31f3c7e35c15b9aef5a4d57ad9e2b715a24895ad0a7486ca8ae6306d2
title: Publish Views to Salesforce
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/pro/desktop/publish_to_salesforce.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/en-gb/publish_to_salesforce.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8104204a977d32bebcc6cf13563c8b3527408fdc6ffe94543001408c8b5b08fe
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
  
![Publish to Salesforce dialog showing the list of apps that you can choose from.](/tableau/next/en-gb/pro/desktop/en-gb/Img/publish-to-salesforce-dialog.png)  
9. Click Publish.

## Who can see the published view in Salesforce?

When you publish a view to Salesforce, anyone with access to the selected CRM Analytics app or Lightning page can see that the content exists. However, only those signed in with existing Tableau permissions can see the view.