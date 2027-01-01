---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bf87a9f6204fa3ec530d7c2533c2f573affdeaa2499358fc2e16e176f7860a2e
title: Provider Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_provider_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_provider_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c18d86f1165fda52ffd15f240fc58b7763e655ecbd1f0c17a75173bd154dab9e
description: Powered by the provider data model, Provider Search helps your users find healthcare providers based on criteria such as location, specialty, and whether the provider is accepting new patients.
products:
  - Health
release: "264"
---
# Provider Search

Powered by the provider data model, Provider Search helps your users find healthcare providers based on criteria such as location, specialty, and whether the provider is accepting new patients.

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
    </table>

Provider Search uses data stored in various records such as Contact, Account, Healthcare Provider, and Healthcare Practitioner Facility. However, some of this data isn’t searchable on its own. Provider Search includes automation that maps the source data to a searchable object called Care Provider Searchable Field. Automation keeps the data from the source records in sync so that your users always have the most recent information.

Starting in Spring ‘24, you can configure Provider Search with Criteria-Based Search and Filter. To learn how Criteria-Based Search and Filter enhances the search experience, compare provider search features.

- **[Compare Provider Search Features](https://help.salesforce.com/s/articleView?id=ind.admin_provider_search_legacy.htm&release=264.0.0&type=5)**  
    Understand the capabilities of Provider Search and Provider Search with Criteria-Based Search and Filter and decide which features best meet your requirements.
- **[Set Up Provider Search in Health Cloud](https://help.salesforce.com/s/articleView?id=ind.admin_provider_search_setup.htm&release=264.0.0&type=5)**  
    To set up Provider Search, first ensure your data is ready. Then you can give users access to the right fields and enable the necessary features in Setup. After that you can configure your users’ search experience.
- **[Set Up Provider Search on an Experience Cloud Site](https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_search_experience_cloud.htm&release=264.0.0&type=5)**  
    Give external users the ability to find the most suitable providers. Add a search page to your Experience Cloud site and configure the search component. Give authenticated and guest users the permissions required to run searches.

#### See Also

- [_Health Cloud Developer Guide_: CareProviderSearchableField Object](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/sforce_api_objects_careprovidersearchablefield.htm)