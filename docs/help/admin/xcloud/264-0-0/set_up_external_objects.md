---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7bed0e5b0f1716dcc291564e17a868f1014f961ebb849397ad3af00b2b165f98
title: Set Up Heroku External Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/set_up_external_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.set_up_external_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e2a2154c15ada614ae2df736bd62555c13c78a04f6aee1f59dd443260a87d06f
description: Provision Heroku Connect, create OData service login credentials, and choose the tables and views you want to expose.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Set Up Heroku External Objects

Provision Heroku Connect, create OData service login credentials, and choose the tables and views you want to expose.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d15389e34">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15389e34 ">To set up Heroku External Objects:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15389e34 ">ModifyAllData and PrivacyCenter</td>
          </tr>
        </tbody>
      </table>

In Heroku:

1. Ensure that the [Heroku Connect add-on](https://devcenter.heroku.com/articles/heroku-connect#setting-up-heroku-connect) is set up. Optionally, to sync your data with Salesforce, authorize your connection with Salesforce.
2. From the Heroku Connect Dashboard, click **External Objects**. If it’s your first time using Heroku External Objects, create the OData service’s login credentials.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-data_protection_and_privacy-264-0-0-production-enus/c4d0002c-0360-4ae7-9bcd-cb52133a029e/images/icon_note.png)
    
    Note You can view and manage login credentials at any time from the dashboard.
3. Copy the OData 4.0 Service URL. Your OData consumer calls this URL endpoint to access your shared Heroku Connect data sources.
4. Choose any tables and views you want to expose. All schemas within your Heroku Postgres database are available, including schemas not actively managed by Heroku Connect.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-data_protection_and_privacy-264-0-0-production-enus/c4d0002c-0360-4ae7-9bcd-cb52133a029e/images/icon_note.png)
    
    Note Tables support writes, but views don’t. Additionally, Heroku Connect requires each view to contain a uniquely valued column named “id”.