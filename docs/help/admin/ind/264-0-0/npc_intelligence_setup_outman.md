---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ec2efcd87598d77300893bc08e9d7d340cb10338d909734660b74cdc8f1e32ba
title: Set Up Data Bundles for Outcome Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/npc_intelligence_setup_outman.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.npc_intelligence_setup_outman.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a2d0d7fc592a3999681d64638bba9983793f11cf0f886d89177ce527cd8f996
description: The Outcome Management data bundle is a tool to quickly and easily map your Outcome Management objects to data model objects in Data Cloud. After you’ve mapped your objects, you can take advantage of Data Cloud’s tools and analytics and combine your Salesforce data with additional data streams for a complete view of your organization’s stakeholders.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Set Up Data Bundles for Outcome Management

The Outcome Management data bundle is a tool to quickly and easily map your Outcome Management objects to data model objects in Data Cloud. After you’ve mapped your objects, you can take advantage of Data Cloud’s tools and analytics and combine your Salesforce data with additional data streams for a complete view of your organization’s stakeholders.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Education Cloud, Energy and Utilities Cloud, Nonprofit Cloud, and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.outcome_management_editions_security_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Outcome Management. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1747e65">User
                Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1747e65 ">To use Outcome Management:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1747e65 ">
                <p>Outcome Management permission set </p>
                <p>OR</p>
                <p>Manage Outcomes
                  system permission</p>
                <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ind.outcome_management_editions_security_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Outcome Management. Then learn about how your product handles permissions and how to assign them."> Learn more about these
                    permissions.</a></p>
              </td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1747e65 ">To connect your data to Data Cloud:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1747e65 ">
                <p style="margin-bottom:0;">Data Cloud Architect permission set</p>
              </td>

            </tr>
          </tbody>
        </table>

Follow these steps to connect your Outcome Management data to Data Cloud.

## Set Up the Data Bundle

Use the Outcome Management data bundle guided setup to configure Data 360, create and map Data 360 assets, and ingest Data 360 data for Outcome Management.

### Find the Guided Setup

Before you begin, fulfill these prerequisites.

- Current user is a system admin.
- Outcome Management is enabled in your Salesforce org.
- Data 360 is purchased for your Salesforce org.

Go to the guided setup for your data bundle.

1. From Setup, in the Quick Find box, enter Intelligence, and then select Outcome Management Intelligence.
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
5. Return to the Outcome Management Intelligence setup page.

### Configure Data 360 User Access

Provide the integration user with write access to the Outcome Management objects and fields.

1. From the Outcome Management Intelligence setup page, go to the Configure Data 360 User Access step.
2. Click **Configure Data Cloud Access**.
    
    The configuration is completed automatically.

### Create Data Streams

1. From the Outcome Management Intelligence setup page, go to the Create Data Streams step.
2. Click **Create Data Streams**.
3. Create data streams.
    1. Click **New**.
    2. Select **Salesforce CRM** and then click **Next**.
    3. Select the Salesforce org that you want to ingest data from.
    4. Select the data bundle that you want to use to bring your CRM data into Data 360.
        
        For example: Select **Outcome Management Data Bundle** to bring that data into Data Cloud.
    5. Click **Next** through the menus.
4. Select your Data Space and click **Deploy**.

#### See Also

- [Manage Access with Data Cloud Permission Sets](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_permission_sets.htm&language=en_US)
- [Connect Data](https://help.salesforce.com/s/articleView?id=data.c360_a_data_ingestion.htm&language=en_US)
- [Plan Your Data Cloud Strategy](https://help.salesforce.com/s/articleView?id=data.c360_a_plan_data_strategy.htm&type=5&language=en_US)
- [Data Stream Schedule in Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_data_stream_schedule.htm&type=5&language=en_US)