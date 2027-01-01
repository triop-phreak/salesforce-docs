---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b9ef4f6de7ff589aba78f795e009a59dc51096fa53ec6f9c8cd52ff237c01de8
title: Assign the Unified Constituent Account Record Page to Person Account Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_assign_unified_constituent_account_record_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_assign_unified_constituent_account_record_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b26f297cfdc356b3787ddb9ed88061fc77745d9403e708de2c53d713f0cf7879
description: Activate the Lightning record page and assign it to Person Account record types so that Person Account records in the Benefit Management app use the custom Public Sector Cloud layout.
products:
  - Public Sector
release: "264"
---
# Assign the Unified Constituent Account Record Page to Person Account Records

Activate the Lightning record page and assign it to Person Account record types so that Person Account records in the Benefit Management app use the custom Public Sector Cloud layout.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d17077e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17077e63 ">To assign Lightning record pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17077e63 ">Customize Application AND View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

Before you begin, configure Einstein Generative AI for Public Sector. See [Configure Einstein Generative AI for Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_configure_einstein_generative_ai_public_sector.htm&release=264.0.0&type=5 "Turn on Einstein and Einstein Generative AI for Public Sector so caseworkers can generate AI-powered summaries on constituent Account records.").

The Unified Constituent Account Record Page ships as part of the Public Sector Unified Constituent app. After you install the app, activate the page and assign it to Person Account record types in the Benefit Management app.

1. From the App Launcher, find and select the **Benefit Management** app.
2. Open an Account record.
3. Click the gear icon, and then click **Edit Page**.
4. In the **Label** field, enter Benefit Management Account Record Page.
5. In the **API Name** field, enter Benefit\_Management\_Account\_Record\_Page.
6. Save your changes.
7. Click **Activate**.
8. Click the **App, Record Type, and Profile** tab.
9. Click **Assign to Apps, Record Types, and Profiles**.
10. Select **Benefit Management**, and then click **Next**.
11. Select a form factor, and then click **Next**.
12. Select **Person Account** as the record type, and then click **Next**.
13. Select the profiles to assign to the Benefit Management Account Record Page. At minimum, select **Standard User** and **System Administrator**, and then click **Next**.
14. Review your assignments, and then save your changes.

To verify the assignment, navigate to a Person Account record in the Benefit Management app. The record now uses the unified constituent account record page layout (`pss_unfd_cstn__Account_rec_L`), with the constituent profile card, household group information, Tableau financial metrics, and the Einstein Summary component.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)

Note Account page updates apply only within the Benefit Management app. They don't apply to the Investigative Case Management or Licenses, Permits, and Inspections apps.

#### See Also

- [Unified Constituent Profile for Benefit Management](https://help.salesforce.com/s/articleView?id=ind.psc_unified_constituent_profile_benefit_management.htm&release=264.0.0&type=5 "Bring together constituent benefit information, Einstein-generated summaries, priority alerts, and Data 360 insights on a single account page so your team can work cases from one place.")
- [Enable Unified Constituent Profile for Benefit Management](https://help.salesforce.com/s/articleView?id=ind.psc_enable_unified_constituent_profile_benefit_management.htm&release=264.0.0&type=5 "Set up the unified account page experience for benefit management caseworkers. Complete the analytics setup, deploy datakits, turn on the feature with Salesforce Go or manually, and assign permission sets to your users.")
- [Configure Einstein Generative AI for Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_configure_einstein_generative_ai_public_sector.htm&release=264.0.0&type=5 "Turn on Einstein and Einstein Generative AI for Public Sector so caseworkers can generate AI-powered summaries on constituent Account records.")
- [Person Accounts in Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_admin_concept_psc_data_model_person_account.htm&release=264.0.0&type=5 "Use person accounts to represent constituents who apply for licenses, permits, programs, benefits, grants, and services.")