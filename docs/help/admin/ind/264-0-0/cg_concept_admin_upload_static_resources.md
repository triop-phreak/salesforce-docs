---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 050458a1b23708ea920969cfcadcf195bd4fdb4cdafaff76fad5b2ee64a505f7
title: Static Resource Files for Consumer Goods Cloud Managed Packages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_admin_upload_static_resources.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_upload_static_resources.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 116dfc5c02f9499d863c81343a3672b6f2d5a58c215c362778d4bd13e466c674
description: After you download and install managed packages, upload multiple files from Static Resources to Salesforce by using dataloader.io.
products:
  - Consumer Goods
release: "264"
---
# Static Resource Files for Consumer Goods Cloud Managed Packages

After you download and install managed packages, upload multiple files from Static Resources to Salesforce by using dataloader.io.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience </p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
              <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled
            </p>
          </td>

        </tr>
      </tbody>
    </table>

CSV files contain data that need to be entered in the corresponding objects of the Salesforce Organization to run and allow usage without the need to create large amounts of setup data.

CSV files contain data such as:

- Templates for multiple application objects
- Mobility picklist information and translations
- Basic system configurations
- Synchronization setup
- Mobile app themes

To load this data, prepare your org and upload the static resource files for each persona.

- **[Create HKey Fields for Consumer Goods Objects](https://help.salesforce.com/s/articleView?id=ind.cg_task_create_hkey_field.htm&release=264.0.0&type=5)**  
    Create HKey fields for the Job Template and other objects before you upload files for the objects from static resources.
- **[Handle Validation Rules for Consumer Goods Cloud Static Resource Uploads](https://help.salesforce.com/s/articleView?id=ind.cg_task_handle_validation_rules.htm&release=264.0.0&type=5)**  
    Deactivate validation rules before you upload static resource for an object. Ensure to activate the rules after the upload.
- **[Upload Static Resource Data for Consumer Goods Cloud Managed Packages](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_run_demo_data_batch_process.htm&release=264.0.0&type=5)**  
    When installing the Consumer Goods Cloud managed packages for the first time, upload data such as system configurations, templates for objects, translations, picklist mappings, synchronization setup, and demo data for retail execution objects, use an Apex code.
- **[Upload Penny Perfect Pricing Static Resource Data](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_upload_ppp_data.htm&release=264.0.0&type=5)**  
    When installing the Consumer Goods Cloud managed packages for the first time, upload Penny Perfect Pricing-related data to Salesforce using an Apex code.
- **[Upload Direct Store Delivery (DSD) Static Resource Data](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_upload_dsd_data.htm&release=264.0.0&type=5)**  
    When installing the Consumer Goods Cloud managed packages for the first time, use an Apex call to upload DSD-related data to Salesforce.
- **[Upload Hybrid Persona Static Resource Data](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_upload_hybrid_user_data.htm&release=264.0.0&type=5)**  
    When installing the Consumer Goods Cloud managed packages for the first time, use an Apex class to upload both the retail execution and direct store delivery data to Salesforce for a hybrid user persona.
- **[Upload Route Sales User Persona Static Resource Data](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_upload_route_sales_user_data.htm&release=264.0.0&type=5)**  
    When installing the Consumer Goods Cloud managed packages for the first time, upload retail execution data to Salesforce for a route sales user persona using an Apex class.