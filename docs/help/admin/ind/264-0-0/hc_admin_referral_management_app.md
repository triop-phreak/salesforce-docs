---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4e2e1d302a353cce12f6a6e040d93afcb3505ca049c6b8d5b41c166894268cf2
title: Set Up the Referral Management App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_referral_management_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 47c7abc1906fc01523366e91bbe574ac68690e3a0994aab67282d9e20347d419
description: Give referral coordinators complete visibility into key referral metrics by setting up the Referral Management app and Enhanced Analytics for Healthcare. The Referral Management app shows Referral Analytics dashboards such as Referrals Insights, Top Referrals, and Referrals Performance. These dashboards help coordinators assess the referral process efficiency and expedite patient care.
products:
  - Health
release: "264"
---
# Set Up the Referral Management App

Give referral coordinators complete visibility into key referral metrics by setting up the Referral Management app and Enhanced Analytics for Healthcare. The Referral Management app shows Referral Analytics dashboards such as Referrals Insights, Top Referrals, and Referrals Performance. These dashboards help coordinators assess the referral process efficiency and expedite patient care.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and CRM
                Analytics for Healthcare</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d101737e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d101737e66 ">To configure and enable features:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d101737e66 "> Health Cloud Foundation permission set</td>

          </tr>
        </tbody>
      </table>

The Referral Analytics dashboards embedded in the Referral Management app rely on data from clinical service requests, and are available as standalone components for other page layouts. Use the dashboards as is or customize them based on your requirements.

1. From Setup, in the Quick Find box, enter Referral Management, and then select **Referral Management Settings**.
2. If you haven’t already done so, set up CRM Analytics for Health Cloud. Click **Go to Health Cloud CRM Analytics Settings**. Then follow the guided setup instructions on the page to check prerequisites, enable CRM Analytics, and set up Enhanced Analytics for Healthcare.
3. Back on the Referral Management Settings page, enable **Referral Management App**. You can find the app via the App Launcher.
4. From the App Launcher, search for and select the Referral Management app.
5. If the Home page is blank, click Edit Page from the Setup menu, and then activate the page.

#### See Also

- [Provide Patient and Member Insights with Analytics](https://help.salesforce.com/s/articleView?id=ind.landing_tableau_crm.htm&release=264.0.0&type=5 "CRM Analytics for Health Cloud gives you a complete view of your data to help you deliver connected, one-to-one patient or member care. Use business insights from CRM Analytics apps to drive intelligent patient engagement, improve care effectiveness, and identify and manage risk throughout your patient and member population.")
- [_Salesforce Help_: Dashboards](https://help.salesforce.com/s/articleView?id=analytics.rd_dashboards_overview.htm&type=5&language=en_US)