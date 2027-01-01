---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cc95948e2789d22b3df3f209daf835ce0d58935ec25ec584cef48c0f2fc76bd1
title: Configure Advanced Search and Search Result Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_account_search_configure_advanced_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_account_search_configure_advanced_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0871c64ec0e3ffecfa194db00254003712a4e34b0ff24bde10c48ee25010e730
description: Configure the field sets and settings that control the Advanced Search page, where users search for existing accounts before creating an account. Field set mappings define the fields used for search criteria by record type. General settings control related options, including external search results, contact point address sorting, and the field sets used for business license search and for affiliation and specialty details. You can apply these configurations at the org and profile level.
products:
  - Life Sciences
release: "264"
---
# Configure Advanced Search and Search Result Pages

Configure the field sets and settings that control the Advanced Search page, where users search for existing accounts before creating an account. Field set mappings define the fields used for search criteria by record type. General settings control related options, including external search results, contact point address sorting, and the field sets used for business license search and for affiliation and specialty details. You can apply these configurations at the org and profile level.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d112547e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d112547e66 ">To configure advanced search:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d112547e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Auto-calculated fields, such as the Healthcare Provider's Specialties field, are not supported for advanced account search on the Life Sciences Cloud mobile app.

1. From the App Launcher, find and select **Admin Console**.
2. Click **Search Before Create**, and then click **Field Set Mapping**.
3. To associate custom field sets based on your preferences, [create custom ‌field sets](https://help.salesforce.com/s/articleView?id=platform.fields_editing_field_sets.htm&type=5&language=en_US) and select them for the required record type.
    
    The Life Sciences Customer Engagement managed package includes these field sets for HCP and HCO record types.
    
    |  |  |
    | --- | --- |
    | lsc4ce\_HcpAccountSearch | fields on the HCP Advanced Search page |
    | lsc4ce\_HcoAccountSearch | fields on the HCO Advanced Search page |
    | lsc4ce\_HcpAccountSearchResults | fields on the HCP search result page |
    | lsc4ce\_HcoAccountSearchResults | fields on the HCO search result page |
    | lsc4ce\_HcpAccountCreation | fields on the HCP Create Account page |
    | lsc4ce\_HcoAccountCreation | fields on the HCO Create Account page |
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note
    
    The field set you select for a record type controls the Advanced Search page on both the desktop site and the Life Sciences Cloud mobile app. It also controls the Create Account page on the mobile app. Account fields appear under Account Information, and Healthcare Provider fields appear under Associated HCP Information. On the desktop site, the Create Account page uses the Account page layout assigned to the user's profile and record type, and all of the fields appear under Account Information.
    
    - By default, the Health Care Provider record type uses lsc4ce\_HcpAccountCreation and the Health Care Organization record type uses lsc4ce\_HcoAccountCreation.
    - Until you select a field set for the record type, the Advanced Search page uses lsc4ce\_HcpAccountSearch or lsc4ce\_HcoAccountSearch, and the Create Account page on the mobile app uses lsc4ce\_HcpAccountCreation or lsc4ce\_HcoAccountCreation.
    - After you select a field set for the record type, the Advanced Search page and the Create Account page on the mobile app use the field set you selected.
    
    The search result page always uses lsc4ce\_HcpAccountSearchResults or lsc4ce\_HcoAccountSearchResults on the desktop site and on the mobile app. Selecting a different field set doesn't change it.
    
    ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_warning.png)
    
    Warning
    
    - Don't use checkbox fields in field sets used for Advanced Search. Checkbox default values can prevent account matches from appearing in search results.
    - Don't use lookup fields in field sets used for Advanced Search. Advanced Search excludes lookup fields from the search layout without showing an error. Supported field types for Advanced Search field sets are Text, Picklist, Multi-Select Picklist, Text Area, Email, and Phone.
    - In the lsc4ce\_\_HcpAccountSearch Account field set, use the Billing Country Code picklist field, not the Billing Country text field. The text field doesn’t drive the dependent country picklist logic, and search criteria don’t resolve correctly.
4. To customize the Advanced Search layout further, select **Search Before Create** on the Admin Console page, and then select **General Settings**.
    1. To show external search results together with internal search results, select **Show external search results along with internal search results**.
    2. To control the fields that appear in the business license search and its results, select the required field sets for **Business License Search Field Set** and **Business License Search Results Field Set**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
        
        Note Set the organization-wide default (OWD) for the Business License object to Private so that users see only the licenses tied to their accounts.
    3. If necessary, select a sorting option for **Sort Contact Point Addresses By** to set the order in which contact point addresses appear in search results.
        
        The lsc4ce\_HcpContactPtAddrSearchResults and lsc4ce\_HcoContactPtAddrSearchResults field sets control which address fields appear for HCP and HCO records, respectively.
    4. To require a workplace address when a user manually creates an affiliation, select **Enforce Workplace Address Dependency**.
        
        For more information, see [Streamline Address Management](https://help.salesforce.com/s/articleView?id=ind.lsc_affiliations_workplace_address_dependency.htm&release=264.0.0&type=5 "Keep practitioner addresses up-to-date by automatically adding the primary address from their affiliated organization whenever a hard affiliation is created. This makes sure that the practitioner's workplace address is always listed, without manual updates.").
    5. To control the fields shown for affiliations and specialties after they're added to an account, select the required field sets for **Affiliations Details Field Set** and **Specialty Details Field Set**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
        
        Note These field sets don't control the fields shown on the New Affiliation or New Specialty page. Those fields come from the page layout assigned to the Provider Affiliation and Healthcare Provider Specialty objects. To change the fields that appear when creating an affiliation or specialty, edit that object's page layout instead.
5. Populate searchable fields on HCP records by using the data from associated records.
    
    1. On the General Settings page, in the left pane, click **Search Before Create Jobs**.
    2. Run the **Update HCP Records with Searchable Data** job.
    3. Alternatively, activate the **Update Healthcare Provider with Searchable Data** data processing engine definition from Setup.
    
    You can create data change requests while creating an account that requires approval.

#### See Also

- [Data Change Request](https://help.salesforce.com/s/articleView?id=ind.lsc_data_change_request.htm&release=264.0.0&type=5 "Use Data Change Request to manage how data changes are submitted, validated, and implemented across the Life Sciences Cloud for Customer Engagement app. Reduce manual corrections, prevent unapproved changes from being applied, and maintain data consistency across both web and mobile apps.")
- [_Salesforce Help:_ Create and Edit Field Sets](https://help.salesforce.com/s/articleView?id=platform.fields_editing_field_sets.htm&language=en_US)
- [_Salesforce Help:_ Run Data Processing Engine Definitions](https://help.salesforce.com/s/articleView?id=ind.dpe_run_definitions.htm&language=en_US)