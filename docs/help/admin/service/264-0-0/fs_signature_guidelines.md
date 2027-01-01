---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d238ef96d3bc1d4573bc4e1c736607c7bc411179b5a9e40ddccc13388c8455cc
title: Field Service Guidelines for Using Signatures on Service Reports
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_signature_guidelines.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_signature_guidelines.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c1aa4e5b157cc68f1da3ea523853c1832116fcec565a271213412a880337ca62
description: Field service workers can capture signatures from customers and partners on service reports. On the service report template, you define the number and type of signatures allowed.
products:
  - Field Service
release: "264"
---
# Field Service Guidelines for Using Signatures on Service Reports

Field service workers can capture signatures from customers and partners on service reports. On the service report template, you define the number and type of signatures allowed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

## Set Up Signature Types

The Signature Type field specifies the role of the person signing a service report. The type ensures that the right person signs your service reports.

For example, when your company performs preventive maintenance, you want both the customer and the mobile worker to sign the final service report. The signatures confirm that both parties agree on the work that was completed.

Your org comes with one signature type called Default. A service report template can contain only one signature per type. If you want to collect more than one signature on a service report, you can add more signature types. In Setup, edit the Signature Type picklist field on the Digital Signature object. Create at least one value for each role that can sign a service report. For example, Technician, Customer, Supervisor, and Supplier. If you expect multiple people in one role—for example, all mobile workers who are at the appointment—to sign a service report, create numbered types: Technician 1, Technician 2, and so forth.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note You can create up to 1,000 signature types. You can’t delete a signature type, but you can deactivate it. When a signature type is deactivated, it can’t be added to a new service report template. However, the signature type still appears in the service report templates that include it.

## Add Signature Blocks to Service Report Templates

A signature block on a service report template contains one signature.

To add a signature block to a service report template, navigate to the Service Report Templates page in Setup. Open a service report template and drag the Signature element to the template layout. Modify the signature block’s settings as needed. The Type field is required. Make sure to add the Signature field, which designates the signature space. You can change the title to reflect who is signing, or hide the title and field labels.

![Signature Window](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_service_signatures.png)

You can add up to 20 signature blocks to a service report template. Because each signature block must use a different signature type, you can’t drag extra signature blocks onto a template until you’ve created corresponding Signature Type values. Double-click a signature block’s title to view its settings.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note Signature blocks can’t use multiple columns.

## Capture Signatures for Service Reports

Signatures are captured from the Field Service mobile app. A captured signature isn’t reused in a future version of the report.

For example, a mobile worker generates a service report for an appointment, and the customer signs it. The mobile worker then updates the service notes to add a recommendation. When the mobile worker regenerates the service report, the customer’s signature doesn’t appear on the new report.

If you want to reuse signatures across all service report versions, contact Salesforce.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note Signature capture and signature reuse are provided strictly on an "As-Is" basis. Customers are solely responsible for ensuring that the use of signature capture and signature reuse complies with applicable laws.

## Find Signed Service Reports

To easily find the service reports that contain signatures, add the Signed checkbox to the Service Reports related list on work orders, work order line items, or service appointments. If a service report contains one or more signatures, this checkbox is automatically selected.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note After the service report is created, the signatures collected during the service event are deleted. See [Create Field Service Customer Reports](https://help.salesforce.com/s/articleView?id=service.fs_create_customer_reports.htm&release=264.0.0&type=5 "In Field Service, create service reports to give your customers summaries of the work that your field service team performed.") for more details.

#### See Also

- [Service Report Fields](https://help.salesforce.com/s/articleView?id=service.fs_customer_reports_fields.htm&release=264.0.0&type=5 "Service reports and digital signatures on service reports have the following fields. Some fields may not be visible or editable depending on your page layout and field-level security settings.")