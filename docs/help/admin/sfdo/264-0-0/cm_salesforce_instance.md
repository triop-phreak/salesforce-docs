---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 76203a9546c18526c065a1fd54305143289fd20972f512e6be391ebee2720ca5
title: Find Your Way Around
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/cm_salesforce_instance.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.cm_salesforce_instance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 021cb24749a524c6b8b1af3f820f6e7540325f39ffae3a0f18c7ddfa1faffd59
description: Learn about the Case Management app and where to find the information you need.
products:
  - Nonprofit
release: "264"
---
# Find Your Way Around

Learn about the Case Management app and where to find the information you need.

- **[Home Tab](https://help.salesforce.com/s/articleView?id=sfdo.cm_salesforce_instance.htm&release=264.0.0&type=5)**  
    The Home tab shows an overview of your work and is the first tab you see when you log in to Case Management.
- **[Contacts Tab](https://help.salesforce.com/s/articleView?id=sfdo.cm_salesforce_instance.htm&release=264.0.0&type=5)**  
    Use the Contacts Tab to view all of your clients.

## Home Tab

The Home tab shows an overview of your work and is the first tab you see when you log in to Case Management.

- Today's Events (1)
- Attendance dashboard, where you can see Contacts who may require followup (2)
    
    - Reports include: Contacts Absent for Last Service Delivery, Contacts with 3 Consecutive Absences, and Contacts without Recent Interactions  
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/images/icon_note.png)
        
        Note Due to [dynamic dashboard limits](https://help.salesforce.com/articleview?id=analytics.rd_reports_dashboards_limits.htm&type=5), we’re shipping this dashboard as a standard dashboard. This means that the numbers on the dashboard will reflect what the installing user sees (the totals for the entire org). However, if you click through to the reports, you'll see correct data. If your org hasn't reached the dashboard limit, you can make the dashboard dynamic so that the numbers are up-to-date for the viewing user. On the dashboard component, click **Open**, then click **Edit**. Click ![Setup icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/resources-product/images/setup.png) to edit dashboard properties. Change View Dashboard As to **The dashboard viewer**. Click **Save**, then click **Done**.
- New Contact, Go To My Notes, and View My Program Engagements buttons (3)
- Recent Sessions, sortable by list view or time frame (4)
- Open Tasks, including overdue tasks linked to related Contact and Task records (5)
- Incidents that have been recently logged (6)
- Client Search, where you can search for Contacts who are designated as Clients (7)

![Home page showing today's events, contacts who may require follow up, recently logged incidents, client search, open tasks, and action buttons](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/case_management/images/home.png)

## Contacts Tab

Use the Contacts Tab to view all of your clients.

The Contacts tab is where you can see all of your Contacts. Click a Contact name to see their Contact record, with the details listed below.

### Client Card

The Client Card includes the following information, unless your Salesforce admin [customized the layout](https://help.salesforce.com/s/articleView?id=sfdo.cm_customize_client_card.htm&release=264.0.0&type=5 "The Client Card displays at the top of a Contact record and shows all of the most important information about a Contact, including name, a photo, contact information, critical alerts, and Client ID.").

- Client photo (1)
- Client's preferred name and pronouns, and a _watch list_ icon![Watch list icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/case_management/images/watchlist_icon.png) if the client needs heightened attention (2)
- Client's roles with your organization; default is Client (3)
- Client's Full Name, Legal Name, Business Phone, and Email (4)
- Critical Client Alerts (5)
- Client ID generator with link to Manage Client ID (6)

![Client Card showing client photo, preferred name and pronouns, watch list icon, client roles, client contact information, critical client information, and client Id generator](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/case_management/images/clientcard.png)

### Contact Information

The Contact information below the client card provides a comprehensive overview of your client's case management engagement, including:

- Tabs (1) to view related records. Each tab shows a summary of information (2), and you can click the name of a record to see it
    
    - Program Engagements: See information about the Contact's Program Engagements, including the Program Engagement’s start date and last service date, the client's stage in the Program, an Attendance Summary showing percentage of participants that were Present out of the total participants Present and Absent, and related records.
    - Client Notes: See full history of notes for this Client.
    - Case Plans: See detailed information about the Contact's Case Plans, including when a Case Plan was created, status, goals, and the details of each plan.
    - Assessments: See a graph with the Client's Assessment scores and dates of completion.
    - Details: See all of the client's contact information.
    - Files: See or add files to the Contact.
    - Related: See related lists that include Intakes, Service Participants, Case Plans, Cases, Related Accounts, Client Alerts, Client Notes, Client Note Relationships, Assessments, and Relationships from NPSP, if you use NPSP.
- Client Search (3)
- New Note to create a New Client Note (4)
- Incidents reported for the client (5)
- New Event, New Task, and Log a Call to show a client's activities and event timeline (6)

![Contact information showing tabs to view Program Engagements, Case Plans, Assessments, Contact Details, and Related lists, details of the selected tab, client search, note action, reported incidents, client activities and event timeline](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/case_management/images/contactinformation.png)