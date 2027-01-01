---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c9b51a03bcec54a86c42f0815ac6f2f8dc0155851021c155c986a679a97024e6
title: Configure Salesforce Backup Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/backup_restore_provision.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.backup_restore_provision.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a24b10dc99775e549e9782d4d18aef0fc02932c29b9bea1844f9e76eb4f122fe
description: After installing the Salesforce Backup app and assigning permissions, configure a secure connection between the app and Salesforce.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Configure Salesforce Backup Settings

After installing the Salesforce Backup app and assigning permissions, configure a secure connection between the app and Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Salesforce Backup &amp; Recover add-on license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18891e72">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18891e72 ">To install the Salesforce Backup managed package:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18891e72 ">
              <p>Modify All Data </p>
              <p>AND</p>
              <p style="margin-bottom:0;">System Administrator</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note This content relates to Salesforce Backup. Read about Backup & Recover in [Own from Salesforce](https://help.salesforce.com/s/articleView?id=platform.own_from_salesforce.htm&type=5&language=en_US).

Before you start, make sure that you have the necessary permission set license and permission set. Read more in [Assign the Salesforce Backup License and Permission Set](https://help.salesforce.com/s/articleView?id=xcloud.backup_restore_permissions.htm&type=5&language=en_US).

1. In the Salesforce Backup app, click the **Settings** tab.
2. In the Provision a Region section, from the dropdown menu, select the AWS region where you want to store your backups. When selecting a region, keep in mind any data residency requirements that apply to your organization.
    
     
    | AWS Region | Location |
    | --- | --- |
    | ap-northeast-1 | Asia Pacific (Tokyo) |
    | ap-south-1 | Asia Pacific (Mumbai) |
    | ap-southeast-1 | Asia Pacific (Singapore) |
    | ap-southeast-2 | Asia Pacific (Sydney) |
    | ca-central-1 | Canada (Central) |
    | eu-central-1 | Europe (Frankfurt) |
    | eu-north-1 | Europe (Stockholm) |
    | eu-west-2 | Europe (London) |
    | eu-west-3 | Europe (Paris) |
    | sa-east-1 | South America (São Paulo) |
    | us-east-1 | US East (N. Virginia) |
    | us-west-2 | US West (Oregon) |
3. If you have no IP restrictions, click **Start**. However, if you do have IP restrictions:
    1. Add the IP address for the Salesforce Backup provisioning API (3.219.91.219) to the [Login IP Ranges](https://help.salesforce.com/s/articleView?id=platform.login_ip_ranges.htm&type=5&language=en_US) on your profile, and then click **Start**.
        
        When provisioning is finished, an IP Addresses section appears on the page. It lists IP addresses that are specific to the AWS region that you selected.
    2. Add the IP addresses in the IP Addresses section to the Login IP Ranges for your user profile.
4. In the Set Up Your Connection section, click **Connect**. This action creates a secure connection by using OAuth 2.0 Web Server Flow between Salesforce and the data storage location in AWS.
5. Click **Test Connection**.
    
    Testing a connection triggers a scheduled job on behalf of the integrated user.
    
    When the test is successful, you're ready to create a backup policy.