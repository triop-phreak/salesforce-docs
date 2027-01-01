---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0d57c8ad82fadcf0003919404cc72cb2f984eccabcb2ccd42b645dde4f8484c6
title: Best Practices for Customizing the Financial Services Cloud Console Apps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_console_apps_std_customization_best_practices.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_console_apps_std_customization_best_practices.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5a66a6cacdf43d8dcf6657e54ec7ae728efec22596fdf0ec0aad057506232abe
description: You can customize the console apps to suit your business requirements.
products:
  - Financial Services
release: "264"
---
# Best Practices for Customizing the Financial Services Cloud Console Apps

You can customize the console apps to suit your business requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>,&nbsp;<strong>Enterprise</strong>, and&nbsp;<strong>Unlimited</strong>&nbsp;Editions</td></tr></tbody></table>

From the App Manager page in Setup, you can edit and customize your app basics. The only thing that you can’t change is the app’s developer name. We recommend that you:

- Update the name, description, and branding for the app.
- Add other items, such as quick text, macros, products, and contracts. The Service Console app includes cases, contacts, accounts, reports, dashboards, chatter, and Home by default.
- Add other utilities, such as an Open CTI softphone, Omni-Channel, Macros, and Customer Insights.
- Assign the app to the appropriate user profiles, such as your service agent profiles.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note The retail banking, commercial banking, and wealth management console apps are automatically assigned to all standard and custom user profiles. You can modify these assignments to make sure that only the right people have access to the app.

To customize the Lightning pages in your console, use the Lightning App Builder to create the record pages.