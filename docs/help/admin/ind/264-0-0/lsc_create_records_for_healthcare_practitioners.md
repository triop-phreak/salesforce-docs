---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5725077a33cb7d682cec3cdf426392f16f3723e49c1285087c6965cf2ca2b7b6
title: Create Records for Healthcare Practitioners
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_create_records_for_healthcare_practitioners.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_create_records_for_healthcare_practitioners.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 162ff971cf36d14f67797cd0ac85677a5a10417e16dd6f0ac902268fb25a1421
description: Create a person account record to represent a healthcare practitioner as a person and create a healthcare provider record to represent what the practitioner does.
products:
  - Life Sciences
release: "264"
---
# Create Records for Healthcare Practitioners

Create a person account record to represent a healthcare practitioner as a person and create a healthcare provider record to represent what the practitioner does.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud or Life Sciences Cloud, and Einstein GPT Platform and Einstein GPT Prompt Builder Add-On licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d112876e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d112876e67 ">To use Provider Relationship Management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d112876e67 ">Health Cloud Provider Relationship Management</td>

          </tr>
        </tbody>
      </table>

Healthcare provider records store business-level details about the healthcare organization or person, such as the provider type.

1. From the App Launcher, find and select **Accounts**.
2. Click **New**.
3. Select the appropriate person account record type for practioners.
4. Enter the practitioner's first name and last name, and salutation if appropriate.
5. Enter optional data such as the practitioner's address and contact information, and then save your changes
6. Add a business identifier for the account such as the National Provider Identification (NPI) number.
    1. From the account's related list, go to Identifiers and click **New**.
    2. For Parent Record, verify the account is selected.
    3. For ID Value, enter the identifier value specific to your country or region.
    4. Save your changes.
7. From the App Launcher, find and select **Healthcare Providers**.
8. Click **New**.
9. For Healthcare Provider Name, enter the practitioner's full name.
10. For Account, select the person account you created for the practitioner earlier.
11. Enter optional data such as the provider type and provider class. For example, select Medical Doctor for the provider type and select Solo Practitioner fo the provider class.
12. For Status, select **Active** to show the provider's current status is active.
13. Save your changes.