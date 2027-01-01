---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ca74aaa7ef0f66721fb7e414bd8b4a5deb9b4f849313d5860177ef5791a5c128
title: Set Up Data Bundles for Volunteer Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/volunteer_mgmt_intelligence_setup_vol_mgmt.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.volunteer_mgmt_intelligence_setup_vol_mgmt.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5eeedd80fd8be186eb1176c84340ce5524d36c7d971f9f00e761b806fef9bffe
description: The Volunteer Management data bundle is a tool to quickly and easily map your Volunteer Management objects to data model objects in Data Cloud. After you’ve mapped your objects, you can take advantage of Data Cloud’s tools and analytics and combine your Salesforce data with additional data streams for a complete view of your organization’s stakeholders.
products:
  - Nonprofit
release: "264"
---
# Set Up Data Bundles for Volunteer Management

The Volunteer Management data bundle is a tool to quickly and easily map your Volunteer Management objects to data model objects in Data Cloud. After you’ve mapped your objects, you can take advantage of Data Cloud’s tools and analytics and combine your Salesforce data with additional data streams for a complete view of your organization’s stakeholders.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions where Volunteer Management is enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16259e75">User
                Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16259e75 ">To use Volunteer Management:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16259e75 ">Manage Volunteer Data permission set</td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16259e75 ">To connect your data to <span>Data 360</span>:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16259e75 ">
                <p style="margin-bottom:0;"><span>Data 360</span> Architect permission set</p>
              </td>

            </tr>
          </tbody>
        </table>

Follow these steps to connect your Volunteer Management data to Data 360.

## Set Up the Data Bundle

Use the Volunteer Management data bundle guided setup to configure Data 360, create and map Data 360 assets, and ingest Data 360 data for Volunteer Management.

### Find the Guided Setup

Before you begin, fulfill these prerequisites.

- Current user is a system admin.
- Volunteer Management is enabled in your Salesforce org.
- Data 360 is purchased for your Salesforce org.

Go to the guided setup for your data bundle.

1. From Setup, in the Quick Find box, enter Intelligence, and then select Volunteer Management Intelligence.
2. Accept the disclaimer.
    
    As you progress through the setup steps, refresh the page to view the completed steps. Completed steps are marked with a green check mark.

### Set Up Data 360

1. Assign user permissions to give yourself and other users access to Data Cloud features and data.
    1. Assign the Data 360 Architect permission set to yourself (the admin user) and any other admins.
    2. Assign the Data 360 User permissions set to your users.
2. To connect your Salesforce org to Data 360, click **Connect an Org**.
    
    Your Salesforce org is shown as connected in the Standard Connections table. If you want to connect other data, from the Standard Data Bundles table, in the row for the bundle that you want to connect, select **Install**.
3. If you have data stored in Marketing Cloud or Commerce Cloud, or in a third party source like Snowflake, Amazon S3, or Google Cloud Storage, click **Connectors Guidance** to open help to create connections to your data.
4. To complete the Set Up Data 360 checklist, click **Go to Data Cloud**.
5. Return to the Volunteer Management Intelligence setup page.

### Configure Data 360 User Access

Provide the integration user with write access to the Volunteer Management objects and fields.

1. From the Volunteer Management Intelligence setup page, go to the Configure Data 360 User Access step.
2. Click **Configure Data Cloud Access**.
    
    The configuration is completed automatically.

### Create Data Streams

1. From the Volunteer Management Intelligence setup page, go to the Create Data Streams step.
2. Click **Create Data Streams**.
3. Create data streams.
    1. Click **New**.
    2. Select **Salesforce CRM** and then click **Next**.
    3. Select the Salesforce org that you want to ingest data from.
    4. Select the data bundle that you want to use to bring your CRM data into Data 360.
        
        For example: Select **Volunteer Management Data Bundle** to bring that data into Data Cloud.
    5. Click **Next** through the menus.
4. Select your Data Space and click **Deploy**.