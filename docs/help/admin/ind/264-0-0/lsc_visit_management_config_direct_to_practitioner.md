---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a50a826a34c481421e6f6abf7d25fdd77c7a062c376c133843642150bd4b1db
title: Configure Direct to Practitioner
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_visit_management_config_direct_to_practitioner.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_config_direct_to_practitioner.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3aec7dd4f0abb22dd03c314502df933b4d11d978ceb00075bb7e7a0145684ad4
description: Configure Direct to Practitioner (DTP) so field reps can capture sample requests for shipping to a healthcare professional's verified address.
products:
  - Life Sciences
release: "264"
---
# Configure Direct to Practitioner

Configure Direct to Practitioner (DTP) so field reps can capture sample requests for shipping to a healthcare professional's verified address.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d208187e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d208187e69 ">Access the Admin Console to configure sample settings and activate trigger
              handlers:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d208187e69 ">Life Sciences Commercial Admin permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d208187e69 ">Modify page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d208187e69 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

- Set up products in the Product and Life Science Marketable Product objects with an allowed distribution method of **Ship** or **Drop and Ship**. For each product, populate the **Parent Product** field with the parent Brand-type Life Science Marketable Product record. Only products with a parent Brand-type record appear in the Direct to Practitioner sidebar during a visit.
- Set up valid **ContactPointAddress** records for the account.

1. From the object management settings for visits, go to **Page Layouts**.
2. Add the **Provider Visit Requested Samples** related list to the visit page layout and the visit record page layout.
    
    Adding the related list to the visit page layout enables the Direct to Practitioner sidebar menu.
3. From the App Launcher, find and select **Life Sciences Commercial**, and then click **Admin Console** | **Visit Administration** | **Visit Settings** | **Samples and Items Settings**.
4. In **HCO Types Allowed**, enter the API names of business account record types eligible to request samples.
5. From the App Launcher, find and select **Life Sciences Commercial**, and then click **Admin Console** | **Trigger Handler Administration**.
6. Activate the **ProviderVisitRqstSampleLockHandler** trigger handler.
    
    This handler applies only to the desktop site because the Salesforce mobile app includes this logic natively.

#### See Also

- [Trigger Handler Administration](https://help.salesforce.com/s/articleView?id=ind.lsc_trigger_handler_administration.htm&release=264.0.0&type=5 "View and activate trigger handlers in the Life Sciences Customer Engagement Admin Console.")
- [Trigger Handlers by Object](https://help.salesforce.com/s/articleView?id=ind.lsc_trigger_handlers_objects.htm&release=264.0.0&type=5 "Review the names, descriptions, and trigger conditions of the trigger handlers associated with each object.")