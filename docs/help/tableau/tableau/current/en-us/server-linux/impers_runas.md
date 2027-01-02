---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 58dffbb415de508f794a4b319391f24442fc3df38a7d0e94698c457133bea63a
title: Impersonate with a Run As Service Account
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/impers_runas.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/impers_runas.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3fcd6f12fdd4918c803aa17fbb0983fc5225b9996df22882bf0406f44310f019
description: Configure SQL Server impersonation using a Run As service account.
---
[Skip to main content](#main-content)

# Impersonate with a Run As Service Account

Impersonating via a Run As service account is the recommended way to perform impersonation. The Run As service account is an Active Directory user account the Tableau Server service can run under on the machine hosting Tableau Server. This same account must have IMPERSONATE permission for the database user accounts in SQL Server. From a data security standpoint, using the Tableau Server Run As service account for impersonation gives the administrator the most control.

To set up impersonation with a Run As User account:

1. [Enable Kerberos Service Account Access](https://help.tableau.com/current/server-linux/en-us/kerberos_runas_linux.htm).
2. Create a workbook in Tableau Desktop. When you create the data connection, select Use Windows NT Integrated security for the workbook's live connection to a SQL Server database:
    
    ![SQL Server Connection configuration window with the option to log on to the server using Windows NT Integrated security selected.](/tableau/current/en-us/server-linux/en-us/Img/impers_runas_nt.png)
3. In Tableau Desktop, publish the workbook to Tableau Server (Server > Publish Workbook).
4. In the Publish dialog box, click Authentication, then in the Authentication dialog box, select Impersonate via server Run As account from the drop-down list:
    
    ![Authentication dialog box with the “Impersonate via server Run As account" option circled.](/tableau/current/en-us/server-linux/en-us/Img/impers_runas_publish.png)
5. Click OK.
6. Test the connection by signing into Tableau Server as a user. When you click a view, you should not be prompted for database credentials and you should only see the data the user is authorized to see.