---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a6113c0d383edcecdff53487c4ce10385bb37fb42232e655f6d21ad2cb3d3582
title: Create Field Service Report Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_customer_reports_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_customer_reports_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e391c41274f6926e677d0efc92ab69d62a86f283db69467e889f00cf4563c518
description: In Field Service, a service report summarizes a work order or service appointment in a PDF that your customers and team members can sign. To control what appears in your service reports, create service report templates.
products:
  - Field Service
release: "264"
---
# Create Field Service Report Templates

In Field Service, a service report summarizes a work order or service appointment in a PDF that your customers and team members can sign. To control what appears in your service reports, create service report templates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16126e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16126e72 ">To edit page layouts and picklist values:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16126e72 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16126e72 ">To create service report templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16126e72 ">Modify All Data, Customize Application, and View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

Users generate a service report for a record by clicking **Create Service Report** on a record. A record’s service reports appear in the Service Report related list. If you choose not to specify a service report template on a work order, it uses the service report template listed on its work type. If the work type doesn’t list a template or no work type is specified, the work order uses the default service report template. The same is true for work order line items.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note To avoid errors when service reports are generated, don't deactivate the default service report template.

There’s an issue with service report templates when they’re saved in IE: the header can overlap the body in reports generated from these templates. Use Chrome or Firefox to save service report templates instead.

1. If you want your team to collect signatures on service reports using the Field Service mobile app, create picklist values for the Signature Type field on digital signatures. Signature types represent the role of the person signing a report.
    1. Navigate to the Setup page.
    2. In Salesforce Classic, from Setup, enter Digital Signatures in the Quick Find box, then select **Fields** under Digital Signatures.
    3. In Lightning Experience, go to Digital Signature in the Object Manager, then click **Fields and Relationships**.
    4. Click **Signature Type**.
    5. From the Signature Type Picklist Values related list, add up to 1,000 values. For tips on creating signature types, see [Field Service Guidelines for Using Signatures on Service Reports](https://help.salesforce.com/s/articleView?id=service.fs_signature_guidelines.htm&release=264.0.0&type=5 "Field service workers can capture signatures from customers and partners on service reports. On the service report template, you define the number and type of signatures allowed.").
2. Add the **Create Service Report** button to page layouts for the following objects:
    - Work orders
    - Work order line items
    - Service appointments
3. Create a service report template.
    1. From Setup, enter Service Report in the Quick Find box, then click **Service Report Templates** under Field Service.
    2. Click **New**, or click **Edit** next to a report template you’d like to adjust. You already have one active template named Standard.
    3. If you’re creating a template, select an existing template as its base and give it a name.
    4. In the Related Templates dropdown menu, at the top of the template editor, select a subtemplate.
        
        ![Drop-down menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_dropdown.png)
        
        Each template comes with four subtemplates, which enables service reports for multiple record types:
        
        - Service Appointment for Work Order
        - Service Appointment for Work Order Line Item
        - Work Order
        - Work Order Line Item
        
        The Related Templates field shows the subtemplate that you’re editing. We recommend customizing all four subtemplates so you’re confident that your service reports contain the right information.
    5. Drag fields, sections, and related lists onto your layout.
    6. Click **Save**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
        
        Note When you preview the report template, it shows the System Administrator profile view. The data shown is simulated, except for images and rich text. If the person creating the service report doesn’t have Read permission on objects or fields in the service report template, those fields don’t appear on the report they create.
    7. (Recommended) Select another subtemplate in the Related Templates field, and customize its layout. Repeat until you’ve reviewed the layout of all four subtemplates.
    8. Click **Activate** next to the template name on the Service Report Templates home page.

- **[Field Service Guidelines for Creating Service Report Templates](https://help.salesforce.com/s/articleView?id=service.fs_customer_report_guidelines.htm&release=264.0.0&type=5)**  
    Service report templates in Field Service determine the type and order of data in service reports. Learn how to customize your service report templates to suit your needs.
- **[Field Service Guidelines for Using Signatures on Service Reports](https://help.salesforce.com/s/articleView?id=service.fs_signature_guidelines.htm&release=264.0.0&type=5)**  
    Field service workers can capture signatures from customers and partners on service reports. On the service report template, you define the number and type of signatures allowed.

#### See Also

- [Service Report Fields](https://help.salesforce.com/s/articleView?id=service.fs_customer_reports_fields.htm&release=264.0.0&type=5 "Service reports and digital signatures on service reports have the following fields. Some fields may not be visible or editable depending on your page layout and field-level security settings.")