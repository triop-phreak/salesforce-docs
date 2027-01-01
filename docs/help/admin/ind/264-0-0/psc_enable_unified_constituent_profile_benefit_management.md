---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ea1eaf9f710dc2f2c86092827a39a85efd18481d0a6c2f1aae875771d8bbdc8f
title: Enable Unified Constituent Profile for Benefit Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_enable_unified_constituent_profile_benefit_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_enable_unified_constituent_profile_benefit_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8fae336a036550481a0d1a1a62e71ecd24c06b1452305f6133b543ff5ee3e5de
description: Set up the unified account page experience for benefit management caseworkers. Complete the analytics setup, deploy datakits, turn on the feature with Salesforce Go or manually, and assign permission sets to your users.
products:
  - Public Sector
release: "264"
---
# Enable Unified Constituent Profile for Benefit Management

Set up the unified account page experience for benefit management caseworkers. Complete the analytics setup, deploy datakits, turn on the feature with Salesforce Go or manually, and assign permission sets to your users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d95475e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d95475e63 ">To enable Unified Constituent Profile for Benefit Management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d95475e63 ">Customize Application, plus any admin permissions your org requires for Setup</td>

          </tr>
        </tbody>
      </table>

Before you begin:

- Complete the analytics setup. The Turn On control stays disabled until the analytics setup is complete.
- Enable Group Membership in your org. Group Membership is required for most features in the Unified Constituent Profile to appear.
- (Optional) Configure the Data 360 connection for enhanced insights.

Complete the following setup procedures in order. Use Salesforce Go for a guided experience, or configure each step manually.

#### See Also

- [Unified Constituent Profile for Benefit Management](https://help.salesforce.com/s/articleView?id=ind.psc_unified_constituent_profile_benefit_management.htm&release=264.0.0&type=5 "Bring together constituent benefit information, Einstein-generated summaries, priority alerts, and Data 360 insights on a single account page so your team can work cases from one place.")
- [Configure Einstein Generative AI for Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_configure_einstein_generative_ai_public_sector.htm&release=264.0.0&type=5 "Turn on Einstein and Einstein Generative AI for Public Sector so caseworkers can generate AI-powered summaries on constituent Account records.")
- [Assign the Unified Constituent Account Record Page to Person Account Records](https://help.salesforce.com/s/articleView?id=ind.psc_assign_unified_constituent_account_record_page.htm&release=264.0.0&type=5 "Activate the Lightning record page and assign it to Person Account record types so that Person Account records in the Benefit Management app use the custom Public Sector Cloud layout.")

## Set Up Analytics

Complete the analytics setup before you enable the Unified Constituent Profile. These prerequisites apply to analytics pages and features, including Tableau Next capabilities.

You also need Data Cloud set up before you complete the Tableau Next steps. See [Enable Tableau Next in Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_lpi_tableau_next_enable.htm&release=264.0.0&type=5 "Turn on Tableau Next in your Salesforce org before you install the Tableau Next app for Licenses, Permits, and Inspections.") for the Tableau Next platform setup details.

1. From Setup, in the Quick Find box, enter Analytics, and then select the Analytics setup page.
2. From Setup, in the Quick Find box, enter Tableau Next, and then select **Tableau Next Setup**.
    
    Turn on the **TableauPlatformEnabled** preference.
3. Assign the Tableau for the Data Solution Permission Set License (PSL) to the appropriate users.

## Deploy Datakits

Deploy the datakits that enable the data connections for the Unified Constituent Profile.

For datakit installation details, see Install the Public Sector Solutions Data Kit in the Public Sector Solutions help.

1. Deploy the Benefit Management datakit.
2. Deploy the Public Sector Common datakit.

## Enable the Feature in Salesforce Go

Use Salesforce Go for a guided experience that walks you through analytics setup, field-level security, and permission set assignment.

If you'd rather configure the feature manually without Salesforce Go, see Enable the Feature Manually instead.

1. From Setup, select **Salesforce Go** from the gear icon.
2. On the Salesforce Go setup page, select **Cloud**, and then select **Public Sector**.
3. Search for **Unified Constituent Profile for Benefit Management**.
4. Follow the guided steps to enable the feature. Complete the same analytics setup and field-level security steps that Set Up Analytics describes.
5. Assign the permission set groups to your users based on their roles.
    - **Benefit Management Caseworker** — for benefit caseworkers and eligibility workers who handle case review and decisions.
    - **Public Sector Solutions Admin** — for program administrators who configure programs, benefits, and disbursement settings.

## Enable the Feature Manually

Configure the Unified Constituent Profile for Benefit Management without Salesforce Go. Use this method if your org doesn't use Salesforce Go or you want full control over each setup step.

If you already started setup in Salesforce Go, finish there with Enable the Feature in Salesforce Go instead.

1. From Setup, in the Quick Find box, enter Tableau Next Settings, and then select **Tableau Next Settings** under Public Sector Solutions.
2. Turn on **Tableau Next for Benefit Management**.
3. Click **Install** next to **Install Public Sector Unified Constituent App for Benefit Management**.
4. To verify installation, click **Go to App Hub**.
5. Assign the permission sets that your users need.
    
    For caseworkers and eligibility workers, assign these permission sets at minimum.
    
    - **Program and Benefit Management Access**
    - **Benefit Disbursement Access**
    - **Public Sector Access**
    - **Decision Explainer Service Access**
    - **OmniStudio User**
    
    For administrators, also assign these permission sets.
    
    - **Advanced Program Management**
    - **Service Excellence for Public Sector**

## Set Up Sales Emails

Turn on Sales Emails and grant field-level security on the Contact Email field so caseworkers can send recertification reminder emails from the Unified Constituent Profile.

1. From Setup, in the Quick Find box, enter Einstein for Sales, and then select **Einstein for Sales**.
2. Turn on **Sales Emails**.
3. From Setup, in the Quick Find box, enter Object Manager, and then open **Contact**.
4. Click **Fields & Relationships**, and then click **Email**.
5. Click **Set Field-Level Security**.
6. Select the profiles that need access, and then save your changes.

## Enable Interaction Summaries

Turn on Interaction Summary so caseworkers see AI-generated summaries of past interactions on benefit assignment record pages.

1. From Setup, in the Quick Find box, enter Interaction Summary, and then select **Interaction Summary Settings**.
2. Turn on **Interaction Summary**.

## Enable Timeline

Turn on Timeline so caseworkers see chronological event histories on the benefit assignment record page.

1. From Setup, in the Quick Find box, enter Timeline, and then select **Timeline Configuration**.
2. Turn on **Timeline**.

## Assign Tableau Next Permission Sets

Assign the permission set that gives users access to Tableau Next analytics features in the Unified Constituent Profile.

Assign the **Public Sector Tableau Next Access** permission set to users who need access to Tableau Next analytics features.

After setup completes, the unified account page layout is available under Benefit Assignment and within Benefit Management. The Einstein Summary component appears on constituent Account pages, and the Priority Items section shows open benefit cases and pending applications.

## Verify the Setup

Confirm that the Unified Constituent Profile components appear correctly on a constituent's Account record.

1. Open an Account record for a constituent who is enrolled in benefits.
2. Confirm that the Einstein Summary component lets you click **Generate Summary**.
3. Confirm that the Priority Items section lists open benefit cases.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)

Note Account page updates apply only within the Benefit Management app. They don't apply to the Investigative Case Management or Licenses, Permits, and Inspections apps.

Next, configure Einstein Generative AI for Public Sector. See [Configure Einstein Generative AI for Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_configure_einstein_generative_ai_public_sector.htm&release=264.0.0&type=5 "Turn on Einstein and Einstein Generative AI for Public Sector so caseworkers can generate AI-powered summaries on constituent Account records.").