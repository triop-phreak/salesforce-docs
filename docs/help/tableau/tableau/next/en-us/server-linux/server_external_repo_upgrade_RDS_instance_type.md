---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6adc981e378f5538f2e348ba0d5596160316e665cfabb242c89ea5afab896f5d
title: Upgrading your RDS Instance
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/server-linux/server_external_repo_upgrade_RDS_instance_type.md
canonical_url: https://help.tableau.com/v0.0/server-linux/en-us/server_external_repo_upgrade_RDS_instance_type.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 931526302b5e1aad00e17911dea4d4d91d587a9652e63e3caab8f446fbaafec5
description: Upgrade your AWS RDS instance hosting the Tableau Server repository.
products:
  - Tableau Advanced Management
---
[Skip to main content](#main-content)

# Upgrading your RDS Instance

If you find that the current RDS instance you are using to host Tableau repository is a performance bottleneck, you can upgrade your RDS instance to a larger size. This topic describes the steps that you can use to upgrade your RDS instance.

1. [Back up Tableau Server Data](https://help.tableau.com/v0.0/server-linux/en-us/db_backup.htm).
2. Stop Tableau Server:
    
    `tsm stop`
3. After confirming that the server has shutdown, sign in to the AWS Management Console and open the Amazon RDS console at
    
    https://console.aws.amazon.com/rds/.
4. In the navigation pane, choose **Databases**, and then choose the DB instance that you want to modify.
5. Choose **Modify**. The Modify DB Instance page appears.
6. Modify your RDS instance by setting the DB instance class to the one you want.
7. Choose **Apply immediately** to make sure that the changes are applied right away. For more detailed information, see [Modifying a DB Instance Running the PostgreSQL Database Engine](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ModifyPostgreSQLInstance.html) on AWS documentation site.
8. Monitor the status of the RDS instance in the AWS console. It may take a while, but when the status shows as Available, you can start Tableau Server and resume normal operations:
    
    `tsm start`

## Who can do this

Tableau Server Administrator who has have access to the Amazon RDS account can perform all the steps required to upgrade the Amazon RDS instance.