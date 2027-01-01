---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 46e57910f65335ab5f120bed29edce48f28c533695cf588160bbdce038c3971b
title: Control Provider Search Data with Custom Data Transformations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_provider_search_data_processing_engine.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_search_data_processing_engine.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b98da55e4dad5185e2929fdafa63c36ded45a4672efec8adabcecd9bd23e1acd
description: You can refine the searchable data used for Provider Search by configuring a custom Data Processing Engine (DPE) definition tailored to your business needs. For example, build a DPE definition that generates searchable data only for healthcare facilities, not healthcare practitioners. Your custom DPE definition can sync data to Care Provider Searchable Field records or to custom searchable object records.
products:
  - Health
release: "264"
---
# Control Provider Search Data with Custom Data Transformations

You can refine the searchable data used for Provider Search by configuring a custom Data Processing Engine (DPE) definition tailored to your business needs. For example, build a DPE definition that generates searchable data only for healthcare facilities, not healthcare practitioners. Your custom DPE definition can sync data to Care Provider Searchable Field records or to custom searchable object records.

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

Create a custom DPE definition by cloning the standard Provider Search DPE definition, and then editing the cloned version.

Before you begin, review these considerations.

- If you use a custom DPE definition to sync data to Care Provider Searchable Field records, you must disable the Standard Provider Search Data Sync. Disabling this setting prevents the standard DPE definition from syncing data to the same records as your custom DPE definition.
- If you use a custom DPE definition to sync data to custom searchable object records, and you also use Intelligent Appointment Management, you must enable the Standard Provider Search Data Sync. Intelligent Appointment Management uses Care Provider Searchable Field records and doesn’t support custom searchable object records. Keep in mind that in this configuration, search results in Provider Search and Intelligent Appointment Management don’t necessarily match because different DPE definitions sync data to different searchable object records.

To get started, carefully review the standard Provider Search DPE definition and plan your changes.

- **[Learn About the Standard Provider Search DPE Definition](https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_search_data_processing_engine_standard.htm&release=264.0.0&type=5)**  
    A provider’s data is spread out across multiple objects, such as Healthcare Provider, Healthcare Practitioner Facility, and Healthcare Provider Taxonomy. The standard Provider Search Data Processing Engine (DPE) definition uses data from these objects to create and update searchable object records that correspond to each provider. Because of the DPE definition, when your users search for a provider, search results show a single record with the provider’s name, location, specialties, and other details derived from multiple objects and fields.
- **[Create a Custom Provider Search Data Processing Engine Definition](https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_search_data_processing_engine_custom.htm&release=264.0.0&type=5)**  
    Transform provider search data based on your business requirements by cloning the standard Provider Search Data Processing Engine (DPE) definition and then editing the cloned version. Your custom DPE definition can sync data to Care Provider Searchable Field records or to custom searchable object records.
- **[Revert to the Standard Provider Search Data Processing Engine Definition](https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_search_data_processing_engine_revert.htm&release=264.0.0&type=5)**  
    Deactivate your custom Data Processing Engine (DPE) definition and begin using the standard Provider Search DPE definition again to sync data to Care Provider Searchable Field records.