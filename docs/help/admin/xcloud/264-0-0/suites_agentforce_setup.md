---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2b6dcf1e79d470c56cf4ef255c0afb0cb5ea97797a322b36ff60428167b7871f
title: Set Up Agentforce and Generative AI for Salesforce Suites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/suites_agentforce_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.suites_agentforce_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1284a7efd30ece96598004d2adec9fc99e00f40834c7c1c73f54956e618bf591
description: Before you can use AI to surface insights or save time on labor-intensive tasks, you must turn on Agentforce and generative AI. From there, customers with an existing Salesforce org must add the AI Summary tool to your record pages.
products:
  - Cross Cloud
release: "264"
---
# Set Up Agentforce and Generative AI for Salesforce Suites

Before you can use AI to surface insights or save time on labor-intensive tasks, you must turn on Agentforce and generative AI. From there, customers with an existing Salesforce org must add the AI Summary tool to your record pages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Free Suite</strong>, <strong>Starter Suite</strong>, and <strong>Pro Suite</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5731e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5731e71 ">To turn on Agentforce and generative AI, and add the AI Summary tool to your record
              pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5731e71 "><strong>Admin</strong> user profile</td>

          </tr>
        </tbody>
      </table>

When you turn on Agentforce and generative AI, we turn on:

- Data Cloud Developer Edition.
- EinsteinGPTPlatformEnabled org preference.
- EinsteinGPTSalesEmailsPref org preference.
- Required AI licenses (PSLs) and permission sets for the General Users and Admin user profiles.
    
    For example, you need the EinsteinGPTSalesSummariesPsl and the EinsteinGPTSalesSummaries permission set.
- Agentforce agent.
- Draft with AI (generative AI).
- AI Summary (generative AI).
    
    Established customers with an existing Salesforce org must add the AI Summary tool to your record pages.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-easy-264-0-0-production-enus/7638e939-fc89-49c3-8082-595abccf7b47/images/icon_note.png)

Note If you’ve created a custom user profile, you must add the required AI licenses (PSLs) and permission sets to the profile. For more information, see:

- The 'Permissions Needed to Use Agentforce and Generative AI' section of [Get to Know AI Features for Salesforce Suites](https://help.salesforce.com/s/articleView?id=xcloud.suites_agentforce_understanding.htm&release=264.0.0&type=5 "Conversational AI tools, like Agentforce Coworker and Agentforce, help you manage business tasks, surface key insights, and prep for meetings more efficiently. Use plain language to describe what you're looking for and these tools instantly pull up the information you need. Generative AI uses your data to automatically create brand-new content, such as personalized emails and account summaries.")
- [Assign a Permission Set License to a User](https://help.salesforce.com/s/articleView?id=platform.users_permissionset_licenses_assign.htm&type=5&language=en_US)
- [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&type=5&language=en_US)

## Turn on Agentforce and Generative AI (Starter and Pro Suites)

Turn on Agentforce and generative AI in Starter and Pro Suites.

1. From the home page, select the Agentforce logo in the top right to open the Agentforce panel.
2. From the Agentforce panel, carefully read the terms and conditions, then click **Agree and Enable**. Setup can take a while. You can navigate away from the setup window during this time.
3. When Agentforce is ready, click the **Refresh** button in the Agentforce panel.

## Turn on Generative AI (Free Suite)

Turn on generative AI in Free Suite.

1. There are two ways that you can reach the Generative AI setup window.
    1. (Option 1) From the **Drive productivity and insights with trusted AI** banner, select the **Turn on AI** button to open the Generative AI window.
    2. (Option 2) From the home page, select the **Get more done with AI** spotlight card to open the Generative AI window.
2. From the Generative AI window, carefully read the terms and conditions, then click **Agree and Enable**. Setup can take a while. You can navigate away from the setup window during this time.

## Add AI Summary Tool to Your Record Pages

Established customers that already have an existing Salesforce org must add the AI Summary tool to your record pages.

1. From the home page, click the Gear icon (**Quick Settings**) in the top-right corner.
2. Select **Open Advanced Setup**.
3. In the Quick Find box, search for “Lightning app” and select **Lightning App Builder**.
4. Locate and select the specific record page you want to edit (for example, Account Record page).
5. Select the **Edit** button within the Lightning page detail.
6. From the **Components pane** (left pane), add the AI Summary component by dragging it onto the Lightning page detail.
7. In the **Properties pane** (right pane), select the prompt templates you want to show.
8. Save your changes, and then activate the page.

For more information about adding the AI Summary tool, see [Add Summary Component to a Page](https://help.salesforce.com/s/articleView?id=ind.einstein_summary_add_to_page.htm&type=5&language=en_US).