---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 84c2d9a02bdc817bc3d5c607d054b86e1f4a890e27134ed88341aac3bf569293
title: Create the Referral Marketing Analytics App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_setup_analytics.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_setup_analytics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ee44495492666e52fc91184dcac2d147cbc53684b1216d053d91106d5c427f2
description: Referral Marketing comes with a CRM Analytics app template. The Referral Marketing app template consists of a set of dashboard and components that help marketing managers and business executives track the performance of referral programs and of their promotions. The admin can use a guided setup to create a CRM Analytics app by using the Referral Marketing app template.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Create the Referral Marketing Analytics App

Referral Marketing comes with a CRM Analytics app template. The Referral Marketing app template consists of a set of dashboard and components that help marketing managers and business executives track the performance of referral programs and of their promotions. The admin can use a guided setup to create a CRM Analytics app by using the Referral Marketing app template.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4548e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4548e72 ">To set up Referral Marketing Analytics:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4548e72 ">
              <p>View Setup and Configuration</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4548e72 ">To assign permission sets: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4548e72 ">Assign Permission Sets</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Referral Marketing, and then select **Referral Marketing Analytics**.
2. Expand **Let Admins Set Up CRM Analytics** and click **Assign Permission Set**.
    
    The Permission Sets page opens in a new tab.
3. Assign yourself these permission sets:
    - CRM Analytics Admin OR CRM Analytics Plus Admin
    - Loyalty Analytics Admin
4. On the guided setup, expand **Get Started with CRM Analytics Setup** and click **Enable CRM Analytics**.
    
    The CRM Analytics Get Started page opens in a new tab.
5. Click **Enable CRM Analytics**.
6. On the guided setup, expand **Configure Data Access for Referral Marketing Analytics** and select the security predicate that determines the users’ access to Referral Marketing data.
7. Expand **Get Analytics for Referral Marketing** and turn on **Enable**.
    
    The installation of the Referral Marketing App starts in the background.
8. Expand **Let Users Access CRM Analytics for Referral Marketing App** and click **Assign Permission Set**.
    
    The Permission Sets page opens in a new tab.
9. Assign these permission sets to users who need access to the Referral Marketing Analytics app:
    - CRM Analytics User OR CRM Analytics Plus User
    - Loyalty Analytics User

It can take up to an hour for the Referral Marketing app to be installed in the org. You can track the installation status on the Requests tab of the Auto-Installed Apps page in Setup.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/images/icon_tip.png)

Tip You can also create and share a CRM Analytics app for Referral Marketing from Analytics Studio by using the Referral Marketing Analytics template.

#### See Also

- [_Salesforce Help_: Create and Share an App from a CRM Analytics Template](https://help.salesforce.com/s/articleView?id=analytics.bi_templates_create_app.htm&language=en_US)
- [_Salesforce Help_: Work with Referral Marketing Analytics](https://help.salesforce.com/s/articleView?id=mktg.referral_analytics_deploy_use.htm&release=264.0.0&type=5 "The Referral Marketing Analytics app provides insights into the performance of your referral programs based on referral data, advocate participation, referral conversion, and promotion revenue.")