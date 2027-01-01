---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 833f9a770bc6fe70ae7db3e58737f384147f39408c91d4d899ec45b7bd15d925
title: Set Up the Financial Services Cloud Data Kit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_data_cloud_setup_data_kit_core.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_cloud_setup_data_kit_core.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c6c025f29c17c8daf606b1f42d762dcb196e67a0a7b6c9fde6ce151476a7b231
description: Set up and configure the components of the data kit.
products:
  - Financial Services
release: "264"
---
# Set Up the Financial Services Cloud Data Kit

Set up and configure the components of the data kit.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><span>Financial Services Cloud</span> is available in Lightning Experience. </p>
            <p style="margin-bottom:0;">Available in:
              <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> editions
            </p>
          </td>

        </tr>
      </tbody>
    </table>

- **[Edit Data Lake Objects to Configure Financial Services Cloud Data Kit](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_cloud_edit_data_lake_object_core.htm&release=264.0.0&type=5)**  
    Edit data lake objects (DLOs) that store transformed data and then map them to data model objects (DMOs). A data lake object is a container for the data brought into Data 360.
- **[Create Data Transforms for the Data Lake Objects](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_cloud_create_data_transforms_core.htm&release=264.0.0&type=5)**  
    A streaming data transform reads one record in a source data lake object, reshapes the record data, and writes one or more records to a target data lake object. The source and target objects must be different objects. A streaming data transform runs continuously as a streaming process, picking up new or changed data.
- **[Activate the Financial Services Cloud Calculated Insights](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_cloud_activate_calculated_insights_core.htm&release=264.0.0&type=5)**  
    Create a calculated insight from an installed Data Kit in Data 360.