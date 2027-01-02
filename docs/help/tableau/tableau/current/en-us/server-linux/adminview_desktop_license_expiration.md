---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 04502ea180d3c28415468ba1a7e24b13dd837ec68fdd04d47537b259e0894059
title: Tableau Desktop License Expiration
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/adminview_desktop_license_expiration.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/adminview_desktop_license_expiration.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2f5c90b5fc82b358f005ba3a836c55c08944679163605ca3bb888b9af81fe8b3
description: Monitor Tableau license expiration dates and statuses using this Tableau Server admin view.
---
[Skip to main content](#main-content)

# Tableau Desktop License Expiration

**Note:** This view is only available to server administrators. To access server views on multi-site deployments, click the site menu and select **Manage All Sites**. For information about how to navigate to administrative views, see [Administrative Views](https://help.tableau.com/current/server-linux/en-us/adminview.htm) .

The Tableau Desktop License Expiration view gives server administrators information about which Tableau Desktop licenses in your organization have expired or need maintenance renewal. This can help you manage licenses efficiently. This view can help you answer the following questions:

- What term licenses have expired?
- What perpetual licenses have expired maintenance?
- What perpetual licenses have maintenance renewals coming up?

To renew a license or get additional renewal information, see [How to renew your Tableau licenses](https://www.tableau.com/support/renew).

**Note:** In order to get data about licenses, each copy of Tableau Desktop needs to be configured to send data to Tableau Server. This configuration can be done at installation time, using scripting or third-party software to install and configure Tableau. For more information, see [Configure Tableau Desktop License Reporting](https://help.tableau.com/current/desktopdeploy/en-us/desktop_deploy_reporting_admin.htm).  
  
In order to view license data, Tableau Desktop License Reporting must be enabled on Tableau Server. See [Enable and configure Tableau Desktop license reporting](https://help.tableau.com/current/desktopdeploy/en-us/desktop_deploy_reporting_admin.htm#enable).

Filters:

- **Product Keys**—Type a string to filter the dashboard to only those licenses that include the string. For example, to only see licenses that begin with TDTD, type TDTD and press return to filter the view. Click the "x" after the string to reset the filter.
- **Department**—Use this filter to control what department(s) the dashboard displays licenses for. The filter is populated based on the Department values used when registering copies of Tableau Desktop.
- **Time Duration**—Use this filter to control the length of time for which the dashboard displays information.

The view includes the following tables, which are affected by the filters you set at the top of the view:

- What keys have expired maintenance—This table shows the product keys for which maintenance has expired, with a vertical line indicating the point at which the six month window for renewing maintenance closes. If maintenance for a key is expired for more than six months you need to purchase a new key in order to qualify for support or upgrades.
- **What term licenses have expired**—This shows the term product keys that have expired.
- What is the maintenance schedule for my keys—This shows the keys and their maintenance status.