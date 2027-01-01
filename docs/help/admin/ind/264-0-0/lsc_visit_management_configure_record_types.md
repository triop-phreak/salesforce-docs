---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 11173b5b06616e4f42a999f1dbedc54f1979718b211a69aae7ef27017f8ff9a1
title: Configure Visit Record Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_visit_management_configure_record_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_configure_record_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a3946ade5322a750846b39129f9afc774c17b163ebdf19e04e122c2ab38eed7
description: Use record types to categorize visits. For example, to differentiate between in-person and remote visits.
products:
  - Life Sciences
release: "264"
---
# Configure Visit Record Types

Use record types to categorize visits. For example, to differentiate between in-person and remote visits.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d216969e40">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d216969e40 ">To manage visit settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d216969e40 ">Life Sciences Commercial Admin permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d216969e40 ">Configure the Visit object:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d216969e40 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. Create matching record types on both the Visit and Provider Visit objects. Make sure that they have identical API names and labels.
2. For consistent behavior across the mobile and desktop platforms, make sure that user profiles and permission sets always have the same level of access to matching Visit and Provider Visit record types. If a record type is available on one platform but not the other for the same user, check the user’s access to that record type on the Visit and Provider Visit objects.
3. Add the Record Type field to the Visit page layout. (Don't add it to the Provider Visit layout.)
4. Change how the New button works in the web interface. This change prevents the standard Salesforce record type selection from affecting how the Visit Engagement page loads.
    1. From Setup, select **Object Manager**.
    2. In Visit, select **Buttons, Links, and Actions**.
    3. Edit the New button.
    4. Make sure that the Lightning Component override is set to `lsc4ce:LogAVisitAction`.
    5. Select **Skip record type selection page**.
    6. Repeat these steps for the New button on the Provider Visit object.
5. Optional: Map record types to restrict which visit types are available for specific accounts.
    1. From the App Launcher, find and select **Admin Console**.
    2. Select **Visit Administration** | **Visit Record Type Mappings**.
    3. Select **New**.
    4. Enter a unique name for the mapping.
    5. Select the account record type, for example, Health\_Care\_Provider.
    6. Select the applicable visit type, for example, Detailing\_Visit.
    7. Change the sort order as needed.
    8. Save the mapping.

To merge these fields seamlessly with the Visit fields, open the Section Properties of the Provider Visit Information section in the page layout editor and deselect **Display Section Header On Detail Page**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Fields are shown in two columns by default. To improve readability, the Text Area and Long Text Area fields automatically span the full width regardless of the layout configuration.