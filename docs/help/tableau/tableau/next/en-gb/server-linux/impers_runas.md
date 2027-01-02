---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 088f4578a74f4f16d49043faf1e75f30a2a773470028368a1f51e644e429a6de
title: Impersonate with a Run As Service Account
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/server-linux/impers_runas.md
canonical_url: https://help.tableau.com/v0.0/server-linux/en-gb/impers_runas.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 682a9476e948cfed5eef87ee39f88916562943f1beff11a7a3acc652d974ea19
description: Configure SQL Server impersonation using a Run As service account.
---
[Skip to main content](#main-content)

# Impersonate with a Run As Service Account

Impersonating via a Run As service account is the recommended way to perform impersonation. The Run As service account is an Active Directory user account the Tableau Server service can run under on the machine hosting Tableau Server. This same account must have IMPERSONATE permission for the database user accounts in SQL Server. From a data security standpoint, using the Tableau Server Run As service account for impersonation gives the administrator the most control.

To set up impersonation with a Run As User account:

1. [Enable Kerberos Service Account Access](https://help.tableau.com/v0.0/server-linux/en-gb/kerberos_runas_linux.htm).
2. Create a workbook in Tableau Desktop. When you create the data connection, select Use Windows NT Integrated security for the workbook's live connection to a SQL Server database:
    
    ![SQL Server Connection configuration window with the option to log on to the server using Windows NT Integrated Security selected.](/tableau/next/en-gb/server-linux/en-gb/Img/impers_runas_nt.png)
3. In Tableau Desktop, publish the workbook to Tableau Server (Server > Publish Workbook).
4. In the Publish dialog box, click Authentication, then in the Authentication dialog box, select Impersonate via server Run As account from the drop-down list:
    
    ![Authentication dialog box with the “Impersonate via server Run As account" option circled.](/tableau/next/en-gb/server-linux/en-gb/Img/impers_runas_publish.png)
5. Click OK.
6. Test the connection by signing into Tableau Server as a user. When you click a view, you should not be prompted for database credentials and you should only see the data the user is authorised to see.