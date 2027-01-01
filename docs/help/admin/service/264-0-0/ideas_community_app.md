---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cb521ae7cfb5c018d85af4e03a59fd1bd8aacf1445961e924ef0b489570781e9
title: Migrate to the Community Application
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/ideas_community_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.ideas_community_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 92a8e12ebe97a92a3899d392c1a83dc035cec2c7e63505c147281b13e42c83f1
description: If your organization enabled Ideas before the Winter '10 release, we recommend that you migrate to the new Community application. The Community application replaces the Ideas application in the Lightning Platform app menu and includes the Ideas and Answers tabs. Answers is a feature of the Community application that enables users to ask questions and have community members post replies. Community members can then vote on the helpfulness of each reply, and the person who asked the question can mark one reply as the best answer.
products:
  - Service Cloud
release: "264"
---
# Migrate to the Community Application

If your organization enabled Ideas before the Winter '10 release, we recommend that you migrate to the new Community application. The Community application replaces the Ideas application in the Lightning Platform app menu and includes the Ideas and Answers tabs. Answers is a feature of the Community application that enables users to ask questions and have community members post replies. Community members can then vote on the helpfulness of each reply, and the person who asked the question can mark one reply as the best answer.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.legacy_editions.htm&amp;language=en_US" target="_blank">View supported editions</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12558e54">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12558e54 ">To customize Ideas settings: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12558e54 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_warning.png)

Warning When you migrate to the Community application, you cannot return to the old Ideas application. The Ideas tab with all your existing data is still available in the new Community application.

To migrate to the Community application:

1. From Setup, enter Ideas Settings in the Quick Find box, then select **Ideas Settings**.
    
    The Community message appears at the top of the Ideas Settings page. If the Community message does not appear, the Community application is already enabled for your organization.
2. Click **Enable** below the Community message. Salesforce checks your organization for any custom objects named Community. If such an object exists, you must delete or rename the object before enabling the Community app.
3. Click **Enable** when Salesforce confirms it's OK to migrate to the Community application.

- **[View Activity for Ideas and Questions](https://help.salesforce.com/s/articleView?id=service.ideas_community_activity_profile.htm&release=264.0.0&type=5)**  
    In an Experience Cloud site, activity statistics for Ideas and Questions appear on your profile page. Others can visit your profile and learn about your participation. Counted activities include things like how many posts you’ve made and how many likes you’ve received.