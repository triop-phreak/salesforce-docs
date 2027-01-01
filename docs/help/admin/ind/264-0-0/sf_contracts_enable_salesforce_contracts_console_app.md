---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 919161808b16a560f16477a5820b75a096f03c2b23344dc4e3e07330fec5083b
title: Enable Salesforce Contracts Console App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_enable_salesforce_contracts_console_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_enable_salesforce_contracts_console_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ebf07fac0a575e4871d56c9f8a49e3b249ce85ee6d02a678023e2353da4e5abc
description: From Setup, the Salesforce admin has to make the Salesforce Contracts Console App visible for profiles. Users can then access the app from the App Launcher.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Enable Salesforce Contracts Console App

From Setup, the Salesforce admin has to make the Salesforce Contracts Console App visible for profiles. Users can then access the app from the App Launcher.

You're logged into the Salesforce instance as a System Admin.

 
| USER PERMISSIONS NEEDED |   |
| --- | --- |
| To enable the Salesforce Contracts Console App: | CLM Admin User |

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, **Professional**, and **Developer** Editions |

1. From Setup, in the Quick Find box, enter profiles, and then select **Profiles**.
2. Click **Edit** next to a profile that you want Salesforce Console App to be visible.
3. To make the app visible.
    1. Go to Custom App Settings.
    2. In Salesforce Contracts (standard\_\_SalesforceContracts), select **Visible**.
4. To set the app as default.
    
    You can select one default app. To set Salesforce Contracts Console App as the default app.
    
    1. Go to Custom App Settings.
    2. In Salesforce Contracts (standard\_\_SalesforceContracts), select **Default**.
        
        The default app appears when users log in for the first time.
5. Save your changes.

**See Also**

[Connect with Salesforce Contracts Console App](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_connect_with_salesforce_contracts_console_app.htm&release=264.0.0&type=5 "The Salesforce Contracts Console serves as a one stop solution for contract management features such as homepage, contracts, and clauses.")