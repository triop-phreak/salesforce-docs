---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9611bad8e385a7d7c908901576ab15785d56aaac92bc395d4caeb6ec56a9f356
title: Configure Bed Search for Crisis Support Center Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_crisis_center_bed_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_crisis_center_bed_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6a9be39b4f1cb1c7d803842fc738b808f84fa95e203a0628c9184614822e065d
description: Set up data about care facility beds—and the associated healthcare facilities, care programs, products, and bed types—so that users can search for beds across facilities.
products:
  - Health
release: "264"
---
# Configure Bed Search for Crisis Support Center Management

Set up data about care facility beds—and the associated healthcare facilities, care programs, products, and bed types—so that users can search for beds across facilities.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d240056e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d240056e66 ">To access care facility bed records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d240056e66 ">Manage Crisis Support Center Management App</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d240056e66 ">To use Data Processing Engine:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d240056e66 "> Data Pipelines Base User</td>

          </tr>
        </tbody>
      </table>

Bed Search is an extension to Provider Search that enables users to search for beds across healthcare facilities. Bed Search adds these new filters to the Provider Search component:

 
| Filter | Description |
| --- | --- |
| Bed Type | The bed type code of the facility bed. |
| Services | The care programs and products associated with a bed in a healthcare facility. |
| Last known bed available | The last known bed available in a facility. |

For Crisis Support Center Management, Bed Search is enabled by default. It appears as a separate tab from Provider Search in the Case record page for the Crisis Support Center Management App. Simply set up the required data to get the search up and running.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note If you haven’t set up Provider Search, see [Set Up Data for Provider Search](https://help.salesforce.com/s/articleView?id=ind.admin_create_provider_search_data.htm&release=264.0.0&type=5 "Create records for practitioners and facilities that contain the basic information your users need in provider search results.").

1. Create code sets and code set bundles to represent the bed types licensed by your state or local government.
2. Verify that care program and care program product data is set up correctly. See [Care Program Management](https://help.salesforce.com/s/articleView?id=ind.landing_care_programs.htm&type=5&language=en_US).
3. To define a bed type in a healthcare facility with the associated care programs and products, create a care facility bed record.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note We recommend that you import the data using the Composite API. Make sure that data about the care programs and products are set up before importing the Care Facility Bed records.
    
    1. From the App Launcher, find and select **Care Facility Beds**.
    2. Click **New**.
    3. Enter a name for the care facility bed type.
    4. Select the associated healthcare facility and the bed type code.
    5. Enter the total bed type capacity number.
    6. If applicable, enter the available bed type capacity number and select the associated care programs and products.
    7. Click **Save**.

That’s it! Users can now search for beds using the Bed Search in the case record page.

#### See Also

- [_Salesforce Help_: Code Sets and Code Set Bundles](https://help.salesforce.com/s/articleView?id=ind.code_sets_and_code_set_bundles.htm&release=264.0.0&type=5 "Having accurate information and standardized definitions is vital for the healthcare industry. For example, a patient who is transferred from one provider to another faces serious consequences if both providers differ in their interpretation of the patient’s data. To avoid this scenario, the healthcare industry uses terminology systems that standardize the definitions of various situations and clinical data. These systems consist of subunits that the industry terms Coding, Codeable Concept, and Value Set.")