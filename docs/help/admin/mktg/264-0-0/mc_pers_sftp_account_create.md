---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 79454f5904bf9c336919729457d2c5550d887928f77e240a8b831ffabaa20da7
title: Create an SFTP Account
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_sftp_account_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_sftp_account_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2005c6119abd6c125603896639f040bc473396fb23a43c986f03302e395f1750
description: Send and receive data from an automated platform safely and securely using ETL Integration. After you create an SFTP account, add the credentials to your FTP client.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Create an SFTP Account

Send and receive data from an automated platform safely and securely using ETL Integration. After you create an SFTP account, add the credentials to your FTP client.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d36786e38">Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d36786e38 ">To create an SFTP account:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36786e38 ">Administrator permissions</td>

          </tr>
        </tbody>
      </table>

1. From the main navigation, select **Security** | **Manage SFTP Configuration**.
2. On the **SFTP Users** tab, click **Create SFTP User**.
3. Add a label. The label appears only on the Manage SFTP Users screen.
4. Select the dataset that this SFTP account can access.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)
    
    Note You can select only one dataset per user. If you access SFTP from more than one dataset, create multiple users. For example, you can set up separate SFTP access for your development and production environments.
5. Save the URL, username, and password for the account by clicking **Download CSV File**. If you forget the username and password, you must create another SFTP account.
6. Copy your username, password, and SFTP login URL to your FTP client.
7. After you copy the username and password, click **Close**. The SFTP login URL is listed in the **SFTP Login URL** field on the **Manage SFTP Users** screen.

#### See Also

- [About ETL Data Feeds](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_integration_about.htm&release=264.0.0&type=5 "Learn more about loading data into Marketing Cloud Personalization.")