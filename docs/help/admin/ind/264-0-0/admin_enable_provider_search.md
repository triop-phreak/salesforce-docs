---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: af052fa0d4d4505d86acbbb42853266aa540a413e5d27a2b47d88f9b6173951e
title: Enable Provider Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_enable_provider_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_enable_provider_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8387522e6921a5974302a227f0717dd8658782bd595d5a7f2dc9b4c807d65011
description: Give internal users and Experience Cloud site users access to Provider Search. Follow guided setup steps that walk you through setting up facilities and practitioners, configuring Criteria-Based Search and Filter, and enabling optional features.
products:
  - Health
release: "264"
---
# Enable Provider Search

Give internal users and Experience Cloud site users access to Provider Search. Follow guided setup steps that walk you through setting up facilities and practitioners, configuring Criteria-Based Search and Filter, and enabling optional features.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                or Life Sciences Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d176831e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d176831e66 ">To administer Health Cloud:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d176831e66 ">Health Cloud Foundation permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d176831e66 ">To use Data Processing Engine:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d176831e66 ">Data Pipelines Base User permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d176831e66 ">To enable Data Pipelines:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d176831e66 ">Customize application user permission</td>

          </tr>
        </tbody>
      </table>

The setting that enables Provider Search creates a Data Processing Engine (DPE) definition. The DPE definition transforms data from contact, account, healthcare provider, and healthcare practitioner facility records to searchable Care Provider Searchable Field records. It synchronizes data one time per day. Or you can manually sync data at any time.

Avoid using numbers in multi-select picklist fields. The standard Data Processing Engine (DPE) definition doesn’t sync such values. For example, a multi-select picklist field value such as Child (5-12) appears in a Care Provider Searchable Field record as Child (-).

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_important.png)

Important If your org existed before Winter '23, you're using legacy Provider Search. Enabling this setting irreversibly disables legacy Provider Search.

1. From Setup, in the Quick Find box, enter Provider Search, and then select **Provider Search Settings**. The page shows the guided setup steps.
2. On the Provider Search settings page, enable Standard Provider Search Data Sync.
3. To improve the accuracy of search results when users search by values in a text field or a text area field that accepts multiple values, enable Provider Search Precise Matching.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note The Provider Search Precise Matching setting doesn’t apply to searches run in the Criteria-Based Search and Filter component.
4. Follow the guided setup steps to configure Provider Search.
    1. Click **Data Setup** and follow steps to set up facilities and practitioners and sync data. The data setup and sync tasks are required.
    2. To use Criteria-Based Search and Filter, click **Criteria-Based Search and Filter** and follow steps to configure search criteria, a searchable object, and search actions.
    3. To provide the search experience to guest users on Experience Cloud sites, click **Guest Experience** and enable access to Provider Search for guest users.
    4. To create custom data transformations for Provider Search, click **Custom Data Processing Engine Definition** and clone the standard Data Processing Engine (DPE) definition. Then customize the definition to suit your business needs.

#### See Also

- [_Salesforce Help_: Compare Provider Search Features](https://help.salesforce.com/s/articleView?id=ind.admin_provider_search_legacy.htm&release=264.0.0&type=5 "Understand the capabilities of Provider Search and Provider Search with Criteria-Based Search and Filter and decide which features best meet your requirements.")
- [_Salesforce Help_: Data Pipelines](https://help.salesforce.com/s/articleView?id=xcloud.sdp.htm&type=5&language=en_US)
- [_Salesforce Help_: Data Processing Engine](https://help.salesforce.com/s/articleView?id=ind.dpe_intro.htm&type=5&language=en_US)