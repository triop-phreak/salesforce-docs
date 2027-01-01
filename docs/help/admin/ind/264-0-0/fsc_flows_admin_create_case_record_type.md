---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b5f7ead87f9e3dc4a8ed99d721f99e965e33606a6c9720fee4313ebfbd2120d1
title: Create a Case Record Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_flows_admin_create_case_record_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_flows_admin_create_case_record_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4be0f0713061ca66fce4ae1e4c194e3ec4cfc3227dd266103da4ba9672904bb6
description: Create a case record type for the cases that the flows create.
products:
  - Financial Services
release: "264"
---
# Create a Case Record Type

Create a case record type for the cases that the flows create.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. From Setup, open **Object Manager**.
2. In the Quick Find box, enter Case, and then select **Case**.
3. Click **Record Types**, and then click **New**.
4. In the Existing Record Type list, to copy all available picklist values, select **Master**. Or, select a specific record type to clone only its picklist values.
5. Enter a record type label that's unique within the object. For example, enter Flow Service Request.
6. In the Support Process list, select the support process that you created for the flows.
7. Optionally, enter a description for the record type. For example, enter Record type for cases created by flows.
8. To activate the record type, select **Active**.
9. Complete the remaining steps according to your requirements.
10. Save your changes, and then edit the values of the standard and custom picklists available for the record type.
11. In your browser, copy the ID of the record type. You need this ID for configuring the Create Service Request subflow.
    
    ![Case record type ID](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/flows/fsc_flows_record_id.png)

Now link the case record type to the Create Service Request subflow.