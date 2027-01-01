---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 02b66512c0318f9cbaa1cb085d554de5f6d1f0df717300200eefaf265b3c9147
title: Mobile App Configuration for Visit Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_visit_management_db_schema_metadata_cache.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_db_schema_metadata_cache.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 538ad44b630707a68b5efa01fd55e9f8c72aece1e7fdc15ba024949d6ee6f8b7
description: Configure object schemas and generate a metadata cache so users can manage visits on the mobile app and the desktop site.
products:
  - Life Sciences
release: "264"
---
# Mobile App Configuration for Visit Management

Configure object schemas and generate a metadata cache so users can manage visits on the mobile app and the desktop site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d180143e64">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e64 ">To set up and manage visits:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e64 ">Life Sciences Commercial Admin</td>

        </tr>
      </tbody>
    </table>

To turn on offline access for the objects that support Visit Management in the Life Sciences Cloud mobile app, create these object metadata cache configurations.

To limit the data that's downloaded to the mobile device, make sure to specify the Salesforce Object Query Language (SOQL) Filter Condition.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note If you use visit action validation scripts that reference custom objects or permission sets, add additional objects to the metadata cache. See [Example Visit Action Validation Scripts](https://help.salesforce.com/s/articleView?id=ind.lsc_custom_scripts_example_visit_action_validation_script.htm&release=264.0.0&type=5 "Visit action validation scripts help make sure that users follow business rules before saving, signing, or submitting a visit. These scripts run when the user selects the Save, Sign, or Submit action.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d180143e115">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d180143e118">Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d180143e121">Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e115 ">BusinessLicense</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e118 ">Data</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e121 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e115 ">BusinessLicenseProduct</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e118 ">Data</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e121 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e115 ">ComplianceStatementDef</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e118 ">Data</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e121 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e115 ">ContentDocument</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e118 ">Data</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e121 ">Required for file attachments.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e115 ">ContentDocumentLink</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e118 ">Data</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e121 ">Required for file attachments.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e115 ">ContentVersion</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e118 ">Data</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e121 ">Required for file attachments.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e115 ">DigitalSignature</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e118 ">Data</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e121 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e115 ">Expense</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e118 ">Data</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e121 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e115 ">ExpenseParticipant</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e118 ">Data</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e121 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e115 ">ExpenseType</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e118 ">Data</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e121 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e115 ">LifeScienceCustomScript</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e118 ">Data</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e121 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e115 ">LifeSciMarketableProduct</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e118 ">Data</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e121 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e115 ">LifeSciProductAcctRstrc</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e118 ">Data</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e121 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e115 ">Location</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e118 ">Data</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e121 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e115 ">PresentationClickStrmEntry</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e118 ">Data</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e121 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e115 ">PresentationForum</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e118 ">Data</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e121 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e115 ">Product2</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e118 ">Data</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e121 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e115 ">ProductBatchItem</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e118 ">Data</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e121 ">
              <ul>
                <li>Not required if the Sample Inventory Management feature isn't used.</li>

                <li>Select Web-to-Mobile Sync.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e115 ">ProductDisbursement</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e118 ">Data</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e121 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e115 ">ProductGuidance</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e118 ">Data</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e121 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e115 ">ProductionBatch</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e118 ">Data</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e121 ">Not required if the Sample Inventory Management feature isn't used.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e115 ">ProductItem</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e118 ">Data</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e121 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e115 ">ProductTerrDtlAvailability</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e118 ">Data</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e121 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e115 ">ProductTerritoryAvailability</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e118 ">Data</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e121 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e115 ">ProviderAcctTerritoryInfo</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e118 ">Data</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e121 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e115 ">ProviderSampleLimit</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e118 ">Data</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e121 ">Select Web-to-Mobile Sync.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e115 ">ProviderSampleLimitTemplate</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e118 ">Data</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e121 ">Select Web-to-Mobile Sync.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e115 ">ProviderSmplLmtTmplAssignment</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e118 ">Data</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e121 ">Select Web-to-Mobile Sync.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e115 ">PrvdVstSmplLmtDiscrepancy</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e118 ">Data</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e121 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e115 ">PrvdVstSmplLmtTransaction</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e118 ">Data</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e121 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e115 ">ProviderVisit</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e118 ">Data</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e121 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e115 ">ProviderVisitDtlProductMsg</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e118 ">Data</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e121 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e115 ">ProviderVisitMarketingItem</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e118 ">Data</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e121 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e115 ">ProviderVisitProdDetailing</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e118 ">Data</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e121 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e115 ">ProviderVisitProdDiscussion</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e118 ">Data</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e121 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e115 ">ProviderVisitRqstSample</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e118 ">Data</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e121 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e115 ">TerritoryAcctProdMsgScore</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e118 ">Data</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e121 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e115 ">TerritoryProdtQtyAllocation</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e118 ">Data</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e121 ">Select Web-to-Mobile Sync.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e115 ">Time Period</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e118 ">Data</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e121 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e115 ">Visit</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e118 ">Data</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e121 ">If a related list is configured, set the attachment download method to
              Cache.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e115 ">Visitor</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e118 ">Data</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d180143e121 ">None</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)

Important After you create these configurations, make sure to generate a metadata cache. This step is important because it makes sure that the mobile app accesses the latest metadata definitions, including any schema changes for supported objects.

- **[Configure Mobile Sync Settings](https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_config_mobile_sync.htm&release=264.0.0&type=5)**  
    Improve mobile app performance and reduce data usage with a more efficient synchronization model. Turn on periodic background synchronization during idle times so that field reps have the most current data is always available to field reps.

#### See Also

- [Create Object Metadata Cache Configuration](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_create_object_metadata_cache_configuration.htm&release=264.0.0&type=5 "The Life Sciences Cloud Mobile app doesn’t automatically load all Salesforce objects and related data. Configure the object metadata cache to define which objects the mobile app stores locally and whether data syncs one-way or two-way between your Salesforce org and the mobile app. This configuration makes sure your sales reps have access to the data they need in the mobile app.")
- [Generate Metadata Cache](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_generate_metadata_cache.htm&release=264.0.0&type=5 "Sync your configuration changes to the Life Sciences Cloud Mobile app by generating a metadata cache. This generated metadata cache includes object schemas and metadata definitions that the mobile app stores locally to support both online and offline modes. Generate a new metadata cache whenever you update Lightning record pages, page layouts, object or schema changes, new or modified feature settings, or permission updates.")