---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c9d686bd304da3f14d050c9e5d04cf0352dcd57fd8e5d0163d1ced5cd26200f6
title: Set Up the Financial Services Cloud Data Kit (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_data_cloud_setup_fsc_data_kit.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_cloud_setup_fsc_data_kit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 18d8e1af8b96c72369ba7fa4d68d221b1c362423ed3b9eb536378e7f9e3b0e38
description: Set up and configure the components of the data kit for Financial Services Cloud Managed Package.
products:
  - Financial Services
release: "264"
---
# Set Up the Financial Services Cloud Data Kit (Managed Package)

Set up and configure the components of the data kit for Financial Services Cloud Managed Package.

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

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_managedpackage_icon.png) _This is a Financial Services Cloud managed package feature._

- **[Edit Data Lake Objects (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_cloud_edit_data_lake_objects.htm&release=264.0.0&type=5)**  
    Edit data lake objects (DLOs) that store transformed data and then map them to data model objects (DMOs). A data lake object is a container for the data brought into Data 360.
- **[Create Data Transforms for the Data Lake Objects (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_cloud_create_data_transforms.htm&release=264.0.0&type=5)**  
    A streaming data transform reads one record in a source data lake object, reshapes the record data, and writes one or more records to a target data lake object. The source and target objects must be different objects. A streaming data transform runs continuously as a streaming process, picking up new or changed data.
- **[Activate the Financial Services Cloud Calculated Insights (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_cloud_activate_calculated_insights.htm&release=264.0.0&type=5)**  
    Create a calculated insight from an installed Salesforce package in Data 360.