---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f2b8c07a2974d1bc6ff7eb6beb7f9843d771837fdfe489d5455475b48be1a28e
title: Bind the Custom Notification Type to the Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_bind_the_custom_notification_type_to_the_mobile_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_bind_the_custom_notification_type_to_the_mobile_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 00deb5e94cba8b1d666d9c84a6d9644a4dc8b23274fe0d15bba5b2365fce632d
description: Ensure that emergency push notifications reach your service resources by connecting your new custom notification type to the Salesforce Field Service mobile app.
products:
  - Energy and Utilities
release: "264"
---
# Bind the Custom Notification Type to the Mobile App

Ensure that emergency push notifications reach your service resources by connecting your new custom notification type to the Salesforce Field Service mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> editions with Energy &amp; Utilities - Growth, Field Service for Energy &amp; Utilities, and Contractors for Energy &amp; Utilities</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d68907e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d68907e72 ">To bind a custom notification type:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d68907e72 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Notification Delivery Settings, and select **Notification Delivery Settings**.
2. In the Custom Notification Types section, edit the **Emergency Callout** record.
3. Select these channels.
    
    - Salesforce Field Service for iOS
    - Salesforce Field Service for Android
4. Save your changes.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/images/icon_important.png)
    
    Important Without this binding, the callout record is created, but no push notification reaches the mobile app.