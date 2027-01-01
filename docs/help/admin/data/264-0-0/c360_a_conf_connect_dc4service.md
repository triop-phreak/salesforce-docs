---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f9953551a591df457a57704e2033d33ea65ce000039eefd771a9de01f8da9947
title: Configure Users and Install Service Cloud Data Bundle
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_conf_connect_dc4service.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_conf_connect_dc4service.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3bae40ae0918cb290acab6a2a29b1aa9f441891bd9dc48619ba8330565cf3226
description: Set up Data Cloud users, add the appropriate permission sets, and then install Service Cloud data bundle. These steps are all done within Data Cloud Setup.
products:
  - Data 360
release: "264"
---
# Configure Users and Install Service Cloud Data Bundle

Set up Data Cloud users, add the appropriate permission sets, and then install Service Cloud data bundle. These steps are all done within Data Cloud Setup.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d168083e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d168083e63 ">To access Data Cloud Setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d168083e63 ">
              <p>System admin profile OR </p>
              <p style="margin-bottom:0;">Data Cloud Architect permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

## Set Up a Salesforce Connection in Data Cloud

A data source and data action target are automatically created for the org where you set up Data Cloud. To connect other Salesforce orgs including Sandbox orgs, you must manually set up a connection. If this step isn’t needed, you can skip this section.

1. Go to **Data Cloud Setup**, and under Salesforce Integrations, select **Salesforce CRM**.
2. Click **New**.
3. Click **Connect to a Salesforce org** or **Connect to a Sandbox org**.
4. You can connect to a Data Cloud sandbox or a Salesforce sandbox org as a data source org. Click **Next**.
5. Create an alias for your org using up to 15 alphanumeric characters. You can't change the alias later. Click **Save**.
6. Log in to the org using your Salesforce credentials. The login for a Salesforce production or developer org is https://salesforce.com. The login for a sandbox org is https://test.salesforce.com.
7. Click **Allow** in the Allow Access menu.

Your org is now available from the Salesforce CRM Connectors page.

## Add Users and Permission Sets

Now you can create users with Data Cloud permissions or update existing users to have Data Cloud permission sets.

1. Go to Data Cloud Setup, under User Management, click **Users**.
2. Add new users or edit an existing user.
3. Select a user and click **Permission Set Assignments.**
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
    
    Note Learn about Data Cloud [standard permission sets](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&type=5&language=en_US).
4. Click **Edit Assignments**.
5. Select the appropriate Data Cloud permission set and click **Add**.
6. Click **Save**.

Repeat these steps for all users needing access to Data Cloud features.

## Install Service Cloud Data Bundle

After connecting Data 360 to a Salesforce CRM org, install standard (sometimes called starter) data bundles to quickly deploy data within Data 360. A data bundle maps Salesforce objects to Data Cloud data model objects (DMOs).

1. From Setup, select **Data Cloud Setup**.
2. Under Salesforce Integrations, select **Salesforce CRM**.
3. Under Standard Data Bundles, click the dropdown arrow for Service Cloud and click **Install**.
4. In the data kit install interface, select **Install for Admins Only** and click **Install**.
5. When the installation completes, click **Done**.