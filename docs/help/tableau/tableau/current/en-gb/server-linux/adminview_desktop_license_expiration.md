---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 46c4d7454640d958d96839ecf89c2ac2381f4c24e0ecf51f4866d75feb1c5d11
title: Tableau Desktop Licence Expiration
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/adminview_desktop_license_expiration.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/adminview_desktop_license_expiration.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5ec813d92a7d029e318610e0a10169b4a43712f76fa4cbaa45edac67afcee127
description: Monitor Tableau license expiration dates and statuses using this Tableau Server admin view.
---
[Skip to main content](#main-content)

# Tableau Desktop Licence Expiration

**Note:** This view is only available to server administrators. To access server views on multi-site deployments, click the site menu and select **Manage All Sites**. For information about how to navigate to administrative views, see [Administrative Views](https://help.tableau.com/current/server-linux/en-gb/adminview.htm) .

The Tableau Desktop Licence Expiration view gives server administrators information about which Tableau Desktop licences in your organisation have expired or need maintenance renewal. This can help you manage licences efficiently. This view can help you answer the following questions:

- What term licences have expired?
- What perpetual licences have expired maintenance?
- What perpetual licences have maintenance renewals coming up?

To renew a licence or get additional renewal information, see [How to renew your Tableau licences](https://www.tableau.com/en-gb/support/renew).

**Note:** In order to get data about licences, each copy of Tableau Desktop needs to be configured to send data to Tableau Server. This configuration can be done at installation time, using scripting or third-party software to install and configure Tableau. For more information, see [Configure Tableau Desktop Licence Reporting](https://help.tableau.com/current/desktopdeploy/en-gb/desktop_deploy_reporting_admin.htm).  
  
In order to view licence data, Tableau Desktop Licence Reporting must be enabled on Tableau Server. See [Enable and configure Tableau Desktop licence reporting](https://help.tableau.com/current/desktopdeploy/en-gb/desktop_deploy_reporting_admin.htm#enable).

Filters:

- **Product Keys** – Type a string to filter the dashboard to only those licences that include the string. For example, to only see licences that begin with TDTD, type TDTD and press return to filter the view. Click the "x" after the string to reset the filter.
- **Department** – Use this filter to control what department(s) the dashboard displays licences for. The filter is populated based on the Department values used when registering copies of Tableau Desktop.
- **Time Duration** – Use this filter to control the length of time for which the dashboard displays information.

The view includes the following tables, which are affected by the filters you set at the top of the view:

- What keys have expired maintenance – This table shows the product keys for which maintenance has expired, with a vertical line indicating the point at which the six month window for renewing maintenance closes. If maintenance for a key is expired for more than six months you need to purchase a new key in order to qualify for support or upgrades.
- **What term licences have expired** – This shows the term product keys that have expired.
- What is the maintenance schedule for my keys – This shows the keys and their maintenance status.