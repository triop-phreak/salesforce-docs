---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 850d4e9601622c2ee9cae9f098617ab1e04dde4ff6d7205121078409d47d6fba
title: Configure Sharing Settings for Financial Deals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_share_financial_deal_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_share_financial_deal_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c67bf92089a430e2d05a3dbd52ef0a782c7d02adcb2b2543d2c6dc840b24419a
description: Give your users access to financial deals using Salesforce data sharing features such as organization-wide defaults, role hierarchy, and rules. Like all standard objects, the Grant Access Using Hierarchies option is enabled for the Financial Deal object. As a result, users in a role hierarchy have access to financial deals for all users that are below them. To prevent users from gaining automatic access to financial deals owned by or shared with their subordinates in the hierarchy, disable the Role Hierarchy-Based Sharing for Deal Management setting. You can’t disable this option from the Organization-Wide Defaults list on the Sharing Settings page.
products:
  - Financial Services
release: "264"
---
# Configure Sharing Settings for Financial Deals

Give your users access to financial deals using Salesforce data sharing features such as organization-wide defaults, role hierarchy, and rules. Like all standard objects, the Grant Access Using Hierarchies option is enabled for the Financial Deal object. As a result, users in a role hierarchy have access to financial deals for all users that are below them. To prevent users from gaining automatic access to financial deals owned by or shared with their subordinates in the hierarchy, disable the Role Hierarchy-Based Sharing for Deal Management setting. You can’t disable this option from the Organization-Wide Defaults list on the Sharing Settings page.

### Required Editions

To share a financial deal and to see the Financial Deal Participant object in the org, ensure that compliant data sharing is enabled for the Financial Deal object.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d178975e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d178975e72 ">To configure sharing settings for financial deals:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d178975e72 ">
              <p dir="ltr">Financial Services Cloud Extension OR FSC Sales</p>
              <p dir="ltr">AND</p>
              <p style="margin-bottom:0;" dir="ltr">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

1. To prevent users from gaining automatic access to financial deals owned by or shared with their subordinates in a role hierarchy, disable the Role Hierarchy-Based Sharing for Deal Management setting. This action disables the Grant Access Using Hierarchies option for the Financial Deal object.
    1. From Setup, in the Quick Find box, enter Deal Management, and then select **Deal Management Settings**.
    2. Disable **Role Hierarchy-Based Sharing for Financial Deals**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
        
        Note This setting is available only if the Deal Management setting is enabled.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
        
        Note The Role Hierarchy-Based Sharing for Deal Management setting applies only to the Financial Deal object. It doesn't affect the Financial Deal Party or Financial Deal Product objects.
2. To configure advanced, compliant data sharing rules for financial deals, enable compliant data sharing for the Financial Deal object.
    
    1. From Setup, in the Quick Find box, enter Compliant Data Sharing, and then select **Object Enablement Settings**.
    2. Enable **Financial Deal**.
    
    To share a financial deal and to access the Financial Deal Participant object, ensure that compliant data sharing is enabled for the Financial Deal object.