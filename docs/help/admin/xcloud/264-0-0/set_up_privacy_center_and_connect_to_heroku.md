---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 411dd87ab9232ba63d517ae3ba2f78f1638eb8cc822d19941142e4e82ff77202
title: Set Up Privacy Center and Connect to Heroku
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/set_up_privacy_center_and_connect_to_heroku.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.set_up_privacy_center_and_connect_to_heroku.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cfd7ba975bec5a62a8588e09373101e9b934fb8d067e9998bd9583894ed2fe4b
description: Use Heroku to securely store your Salesforce data. Get started by installing Salesforce Privacy Center and setting up an archive for data retention.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Set Up Privacy Center and Connect to Heroku

Use Heroku to securely store your Salesforce data. Get started by installing Salesforce Privacy Center and setting up an archive for data retention.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d22443e34">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22443e34 ">To install the managed package:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22443e34 ">PrivacyCenter</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22443e34 ">To assign permission set license and permission set:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22443e34 ">ModifyAllData and PrivacyCenter</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22443e34 ">To set up a Private Space:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22443e34 ">ModifyAllData and PrivacyCenter</td>
          </tr>
        </tbody>
      </table>

- **[Install the Managed Package](https://help.salesforce.com/s/articleView?id=xcloud.install_managed_package.htm&release=264.0.0&type=5)**  
    Add Privacy Center by installing the managed package.
- **[Assign Permission Set to Users](https://help.salesforce.com/s/articleView?id=xcloud.assign_permission_set_to_user.htm&release=264.0.0&type=5)**  
    Give your admins access to Privacy Center features by assigning a permission set license and permission set to them. With this license, users can create retention and portability policies, manage Right to Be Forgotten requests, and view run logs and Privacy Center schedules. Privacy Center comes with 30 licenses.
- **[Process and Store Customer Data with Heroku](https://help.salesforce.com/s/articleView?id=xcloud.heroku_process_and_store_customer_data.htm&release=264.0.0&type=5)**  
    Heroku is a container-based cloud platform that acts as a secure data store for Privacy Center’s Data Retention feature. Through its fully managed data service add-ons, Heroku Postgres and Heroku Redis, Heroku helps you move customer data into storage. The data remains in Salesforce, but other users can’t process or access it.
- **[Provision Heroku Resources for Privacy Center](https://help.salesforce.com/s/articleView?id=xcloud.privacy_center_heroku_details.htm&release=264.0.0&type=5)**  
    The Privacy Center license includes add-on credits that you use to provision Heroku resources for the Data Retention feature.
- **[Set Up Your Private Space](https://help.salesforce.com/s/articleView?id=xcloud.set_up_your_private_space.htm&release=264.0.0&type=5)**  
    Your Private Space is where your customer information is stored and where data synchronization occurs between Heroku and Salesforce. Work with your Salesforce account team to create your Private Space.