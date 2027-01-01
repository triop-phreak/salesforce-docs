---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 834a390ad73cda6f65370e8cb01c08161aa75a6b429a82f3456e174b4b452495
title: Enable and Configure Einstein Relationship Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_arc_admin_enable_eri.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_arc_admin_enable_eri.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a96fe55b117f9b259a154341670b7b48a34b9351f80b605b0fddfc04b95c789d
description: Confirm that Einstein Relationship Insights is enabled in your Salesforce org. Einstein Relationship Insights is needed to configure the active record, person record, and company record objects. Use the record of interest to see recommended relationships. Enable content sources so that your users can explore relationships. For example, connect with Twitter as a content source and enable your users to search for content on Twitter and view recommended relationships based on the attachments.
products:
  - Financial Services
release: "264"
---
# Enable and Configure Einstein Relationship Insights

Confirm that Einstein Relationship Insights is enabled in your Salesforce org. Einstein Relationship Insights is needed to configure the active record, person record, and company record objects. Use the record of interest to see recommended relationships. Enable content sources so that your users can explore relationships. For example, connect with Twitter as a content source and enable your users to search for content on Twitter and view recommended relationships based on the attachments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d366173e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d366173e72 ">To view ARC Einstein Relationships Insights</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d366173e72 ">
              <p>Financial Services Cloud Extension OR FSC Sales</p>
              <p>AND</p>
              <p>FSC Package</p>
              <p>AND</p>
              <p>Einstein Relationship Insights Starter</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Einstein Relationship Insights Growth</p>
            </td>

          </tr>
        </tbody>
      </table>

Before using custom objects for the Active Record Object, Person Record Object, or Company Record Object field, confirm that the objects have search enabled within Salesforce.

1. From Setup, in the Quick Find box, enter Einstein, and then select **Einstein Relationship Intelligence**.
2. Turn on **Einstein Relationship Insights**.
3. Select an active record object. A record based on this object is either created or updated when there’s a response.
    
    ![Enable Einstein Relationship Insights](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/arc/arc_eri_configure.PNG)
    
    This field is applicable only for users with the Einstein Relationship Insights Growth license.
4. Select a person record object. A record based on this object is either created or updated when there’s a response.
    
    Most customers select the contact object.
5. Select the values for Display Field 1, Display Field 2, and Display Field 3.
    
    The display fields let your user select the correct matching record. Multiple matching records exist for a contact or person object.
6. To add more person records, click **Add Person Record Object**.
    
    You can add up to five person record objects. You can also select the record type and the display fields.
7. Select a company record object and the display fields. A record based on this object is either created or updated when there’s a response.
    
    You can add up to five company record objects. Most users select the account object.
8. To add more company records, click **Add Company Record Object**.
    
    You can also select their display fields.
9. Save your changes.
10. Under Content Sources, move the content sources that you want to enable for your users to the selected list, and then save your changes.
    
    ![ERI Content sources](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/arc/arc_eri_configure2.PNG)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note When you disconnect Slack as a content source, ask the Salesforce support team to delete the workspace content. To reconnect with Slack, add Slack as a content source and notify your users to connect with the Slack workspace.

#### See Also

- [_Extend Salesforce with Clicks, Not Code_: Manage Custom Objects](https://help.salesforce.com/s/articleView?id=platform.dev_objectedit.htm&type=5&language=en_US)
- [_Extend Your Industries Cloud with Common Features_: Manage Access to the Einstein Relationship Insights App](https://help.salesforce.com/s/articleView?id=ind.task_admin_configure_connected_apps.htm&type=5&language=en_US)