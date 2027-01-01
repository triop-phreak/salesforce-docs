---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0c00947592894fb16a2d39462a7d8598339f94b99782ad7fbdf5966d63c6177b
title: Customize Account Search Preferences
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_account_search_customize_account_search_preferences.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_account_search_customize_account_search_preferences.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 34f97ff63fc0286aeccf1708289fa1575c1b4b4605603c69d337bfd773254c5d
description: Customize the appearance and behavior of account search options available to users by configuring settings in the Admin Console. You can do this at the org and profile level.
products:
  - Life Sciences
release: "264"
---
# Customize Account Search Preferences

Customize the appearance and behavior of account search options available to users by configuring settings in the Admin Console. You can do this at the org and profile level.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d152500e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d152500e68 ">To customize account search preferences:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d152500e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Admin Console**.
2. Select **Account Management**, and then select **Account Search Preferences**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note You can configure these preferences at the org and profile level. These settings use the Admin Console hierarchical framework. Before you configure them, review how precedence works and the related considerations in [Hierarchical Settings in the Admin Console](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_console_hierarchical_settings.htm&release=264.0.0&type=5 "Several Life Sciences Cloud Admin Console configurations use a hierarchical framework, so you can define settings at the org default level or override them for specific user profiles. Review how precedence works and the current considerations before you plan your configuration.").
3. In the Search Outside Territory section, configure territory-based search settings.
    1. To enable users to search outside their territories, select **Enable users to search for accounts outside the user's territory**. Users can manually align an affiliated account only after you turn on the option to search for accounts outside their territory.
    2. To show active accounts in internal search results, select **Show only active accounts in out-of-territory search**.
    3. to provide users a dropdown with specific countries, select **Add the country filter to the search**.
    4. To restrict search to the countries available to the user, select **Enable country-sepcific search**.
    5. Under the **Search Outside Territory Record Types** sub-section, select the record types available for filtering to include in a search outside the territory and move them to Selected Values.
4. Configure advanced search settings in the Advanced Search section.
    1. To control which countries a user can select in advanced search, select **Restrict search to countries available to the user**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
        
        Note This option doesn't control which accounts the search returns. When this option is selected, the Country Code dropdown on the Advanced Search page shows only the countries in the Available Countries field on the user's User Additional Info record, and the Preferred Country is selected by default when one is configured. The search still runs if the user doesn't select a country or if Available Countries is empty. External search is a separate search, and Country Code is required for it whether or not **Restrict search to countries available to the user** is selected. See [Configure User-Specific Country Settings](https://help.salesforce.com/s/articleView?id=ind.lsc_account_search_set_user_available_preferred_countries.htm&release=264.0.0&type=5 "Narrow the account search scope by configuring the user-specific country settings. Define countries accessible by a user, and designate a country preferred by the user for specific interactions.").
    2. To enable business license-based searching, select **Enable users to search business licenses**.
5. If necessary, under the Additional Search Preferences section, further customize your search preferences.
    1. To enable users to view accounts in a map view (LSC Mobile app only), select **Show accounts in a map view**.
    2. In the **Default Account Type Filters** field, select a default account type filter and an additional provider territory field for searching.
    3. In **Provider Account Territory Info Additional Search Field**, select an additional provider territory field for searching.
        
        The selected filter applies to account searches performed outside the Life Sciences Commercial Accounts tab.
        
        The additional provider territory field you select must be a text field or a lookup field. If you select a text field, search matches the account name or that field. If you select a lookup field, search matches the account name or the related record's name. Don't select a checkbox field. A checkbox can't be searched with the typed text, so Switch Account treats every account in the user's active territory as a match and the typed name doesn't filter the list. To restore name filtering, set the field to None or to a text or a lookup field.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
        
        Note Provider Account Territory Info Additional Search Field applies only when **Let users view all accounts** is off. See [Configure Filter Settings](https://help.salesforce.com/s/articleView?id=ind.lsc_calender_setup_prerequisites.htm&release=264.0.0&type=5 "Let your users view accounts in their active territory and outside their territory.").
    4. In the **Account Record Type APIs** field, select the required record types and move them to Selected Values to configure the record types of accounts available for filtering during search.
    5. To automatically align affiliated accounts after a primary account is aligned to a territory, select **Align affliated accounts automatically after an account is aligned with a territory**.
    6. To prevent users from creating accounts through advanced search, select **Restrict users from creating accounts**.
        
        When you select this option, users won't see the Create Account button on the Advanced Search window.
6. Click **Save**.