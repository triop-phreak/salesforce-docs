---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d330bfde2d093887fdcf94adb282f290f185509e3284a597b361d6a4306b1db9
title: Configure Basic Settings for the Automotive Cloud Data Kit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_data_cloud_setup_prereqs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_data_cloud_setup_prereqs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3c3bb2add955afd9ce00255d8e52817f88c01adfed59b91b279bfc7f723c1455
description: Before you use the Automotive Cloud data kit and the Automotive Cloud specific data model objects, complete the basic setup required to work in Data Cloud.
products:
  - Automotive
release: "264"
---
# Configure Basic Settings for the Automotive Cloud Data Kit

Before you use the Automotive Cloud data kit and the Automotive Cloud specific data model objects, complete the basic setup required to work in Data Cloud.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d49110e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d49110e63 ">To use Data Cloud for Automotive Cloud:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d49110e63 ">
              <p>Salesforce org: Automotive Cloud</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Data Cloud org: Data Cloud
                Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Review and complete all steps mentioned in the Salesforce Data Cloud documentation.
    1. [Plan your Data Cloud strategy](https://help.salesforce.com/s/articleView?id=data.c360_a_plan_data_strategy.htm&type=5&language=en_US).
    2. [Manage Data Cloud users](https://help.salesforce.com/s/articleView?id=sf.c360_a_setup_user_setup_tasks.htm&language=en_US&type=5).
    3. [Manage access with Data Cloud permission sets](https://help.salesforce.com/s/articleView?id=sf.c360_a_setup_permission_sets.htm&language=en_US&type=5).
    4. [Manage data spaces](https://help.salesforce.com/s/articleView?id=data.c360_a_data_spaces.htm&type=5&language=en_US).
    5. [Set up the Salesforce CRM connector](https://help.salesforce.com/s/articleView?id=data.c360_a_set_up_crm_connection.htm&type=5&language=en_US).
2. Enable the features required to access the data kit and its components.
    1. Go to **Data Cloud Setup**.
        
        If you don’t see this option, refresh your page, or log out and log back in with your admin user credentials.
    2. To enable Data Cloud, click **Get Started**.
        
        The setup can take a few minutes.
    3. From Setup, in the Quick Find box, enter Automotive, and then select **Automotive Settings**.
    4. Turn on Automotive.
    5. From Setup, in the Quick Find box, enter Partner, and then select **Partner Lead Management**.
    6. Turn on Partner Lead Management.
    7. From Setup, in the Quick Find box, enter Partner, and then select **Partner Performance Management**.
    8. Turn on Partner Performance Management.
        
        You must enable the features that provide access to the objects used for calculated insights and data streams. You can enable the other Automotive Cloud features as required.
    9. From Setup, in the Quick Find box, enter Vehicle, and then select **Vehicle and Asset Finance**.
    10. Turn on **Vehicle and Asset Finance**.
3. Connect Data Cloud to your Salesforce CRM org.
    1. In Data Cloud, click **Data Cloud Setup**.
    2. In the Quick Find box, enter Salesforce CRM, and then click **Salesforce CRM**.
    3. Click **New**.
    4. To connect to the Salesforce org that has Data Cloud provisioned, click **Connect**.
    5. After you connect your Salesforce org, review the connection details.
        
        Your Salesforce org is now connected as a data source and data action target.
4. Verify the SSOT package version.
    1. In Setup, in the Quick Find box, enter Installed Packages, and then select **Installed Packages**.
    2. Verify that the Salesforce Standard Data Model SSOT is version 1.122 or later.
        
        If the version is earlier than 1.122, contact your Salesforce account representative.
5. Enable object and field permissions.
    1. Log in to the Salesforce org that contains the objects and fields that you want to ingest into Data Cloud.
    2. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
    3. Find and select **Data Cloud Salesforce Connector Integration**.
    4. Click **System Permissions**.
    5. Click **Edit**.
    6. Find and select **Use Automotive Foundation, Use Vehicle and Asset Finance Features, Use Manufacturing Partner Lead Management, Use Manufacturing Partner Performance Management, Use Fleet Management Features, Manage Appraisals and Valuations, Manage Product Service Campaigns, Use Product Service Campaign Management, Batch Management User**.
        
        You must enable the system permissions that provide access to the objects used for calculated insights and data streams. You can enable the other Automotive Cloud system permissions as required.
    7. Save your changes.
    8. Click **Permission Set Overview**.
    9. Click **Object Settings**.
    10. Click on the name of the object for which you want to give access.
    11. Click **Edit**.
    12. In Object Permissions, enable **Read** and **View All Records** permissions.
    13. In Field Permissions, enable **Read Access** for each field.
    14. Save your changes.
    15. Complete these steps for all Automotive Cloud objects mentioned in bundles below that are used in the predefined data streams and calculated insights.
        
        - **For Automotive Foundation**: Asset, Contact, Transaction Journal, Contact Point Address, Product Item, Product2, Order Item, Pricebook Entry, Business Profile, Serialized Product, Vehicle Definition, Product Category Product, User, Pricebook2, Order, Rebate Claim, Vehicle, Associated Location, Account, Product Category, Location, Asset Milestone, User Role, Asset Contact Participant, Asset Account Participant
        - **For Leads and Opportunities**: Opportunity Stage, Opportunity, Lead, Opportunity Line Item, Lead Preferred Seller, Lead Line Item, Opportunity Preferred Seller, Asset Warranty, Warranty Term, Case, Unit Of Measure, Work Order, Work Order Line Item
        - **For Fleet Management and Automotive Finance**: Financial Account Transaction, Financial Account Party, Financial Account Balance, Financial Account, Financial Account Fee, Asset Title, Fleet, Fleet Asset, Fleet Participant. Financial Account Milestone
        - **For Appraisal Management and Product Service Campaign**: Appraisal, Appraisal Adjustment, Appraisal Item, Appraisal Item Add On, Appraisal Item Provider Valuation, Product Service Campaign Work Type, Product Service Campaign Definition, Product Service Campaign Definition Partner Inventory, Product Service Campaign Group Definition Partner, Product Service Campaign Group Definition, Product Service Campaign Definition Production Batch, Product Service Campaign Group Definition Causal Item, Product Service Campaign Definition Related Causal Item, Product Service Campaign Preferred Partner, Production Batch
            
            ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_note.png)
            
            Note When initiating data streams, you could encounter errors for object field labels exceeding 40 characters. As a temporary workaround for this known limitation, manually revise the affected labels to ensure they remain within the 40-character limit.