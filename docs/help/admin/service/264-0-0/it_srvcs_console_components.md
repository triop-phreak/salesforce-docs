---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ed5fe495711c060ac9ef80b94417b783809b163f5fb83e482fced647ba816b52
title: Key Features of the IT Service Desk Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_console_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_console_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3da9c1090619bd08ea33f8d78035ae11d572fc22737a68e034a2dd29fc685bf3
description: The Home page of the IT Service Desk is the main landing page after you log in. The console helps IT managers and fulfillers get the most important information when they start their day, and gives them quick access to key components through the navigation menu and other widgets.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Key Features of the IT Service Desk Console

The Home page of the IT Service Desk is the main landing page after you log in. The console helps IT managers and fulfillers get the most important information when they start their day, and gives them quick access to key components through the navigation menu and other widgets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

## Navigation menu

The navigation menu on the console gives you quick access to these areas.

- Home
- Incidents
- Problems
- Change Requests
- Cases
- Employees
- Dashboards
- Entitlements
- Incident Dashboard
- Problem Dashboard
- Change Request Dashboard
- IT Service Calendar
- Releases
- IT Services Assignment
- Knowledge

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_note.png)

Note Your Salesforce admin can edit the menu according to your company's needs.

![Navigation menu in IT Service Desk](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/it_service/images/it_srvcs_console_nav_menu.png)

## Home Page

The Home page of the console provides a quick, visual overview of your service operations.

- The Home page features dashboards that give you a complete visual look at key metrics, tailored to your role. All IT representatives see charts for incidents across the entire organization whereas support reps logged in as Incident Fulfillers see charts for incidents assigned specifically to them.
- The All Incidents list view shows a list of all incidents, so you can quickly filter, and find issues that need your attention.
- The sidebar includes a Chatter feed to keep you updated, or a list of today's tasks. For views other than the Home page, the content in this sidebar dynamically updates based on the active record, giving reps a contextual view without having to navigate away from the main record page.
- The utility bar at the bottom of the page provides quick access to other tools such as Omni-Channel, Macros, and History. With the Omni-Channel utility bar, you can view incoming incidents and chats.

![Home page for IT Service Desk](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/it_service/images/it_srvcs_console_components.png)

## Employee Information

Get 360-degree insights with a centralized view into an employee's IT assets, support cases, incidents, and historical interactions. Understanding the employee's profile helps you provide faster, more personalized support. The Employee page includes these key details.

- Employee details: Shows identification and contact information, including employee number, employment type, status, and alternate email.
- Assets: Lists all IT equipment assigned to the employee to assist with troubleshooting.
- Cases: Provides a complete history of associated cases so you can understand past support and avoid duplicating efforts.
- Incidents: Lists incidents linked to the employee, including details, such as subject, priority, and status, to help you assess the impact of broader issues.
- Service requests: Shows service catalog requests made by or for the employee, with important details such as the service name, status, and date submitted. You can also submit a new request on behalf of the employee directly from their profile.
- Activity and Chatter feed: Consolidates email logs, service request updates, and system activity into a single chronological feed. Updates that fulfillers and employees deliberately post on a ticket are kept separately as ticket comments. See [Add Ticket Comments to an Incident](https://help.salesforce.com/s/articleView?id=service.it_srvcs_inc_manage_inc.htm&release=264.0.0&type=5 "Post ticket comments to record the updates that people deliberately share on an incident, such as a diagnosis, a decision, or a status note. Comments stay in a dedicated thread, separate from system-generated feed activity.").