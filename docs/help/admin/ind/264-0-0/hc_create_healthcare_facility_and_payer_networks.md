---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3968de3bb97dfe6a11e68de09e3602201013d586fd8876365618aa416b4354c1
title: Create Healthcare Facility and Payer Networks
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_create_healthcare_facility_and_payer_networks.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_create_healthcare_facility_and_payer_networks.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fbe21e54475695d4493a72a0ff6d8d91e35b4e73cb19b05387ad25354cd2b813
description: Create healthcare payer network records for insurance network groups, and then create healthcare facility network records to identify the payer network that a facility or organization is a part of.
products:
  - Health
release: "264"
---
# Create Healthcare Facility and Payer Networks

Create healthcare payer network records for insurance network groups, and then create healthcare facility network records to identify the payer network that a facility or organization is a part of.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d113067e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d113067e66 ">To use Provider Relationship Management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d113067e66 ">Health Cloud Provider Relationship Management</td>

          </tr>
        </tbody>
      </table>

Before you begin, create business account records to represent payer organizations as needed.

1. From the App Launcher, find and select **Healthcare Payer Networks**.
2. Click **New**.
3. Enter a name for the payer network.
4. For Payer, select the payer organization associated with this facility network.
5. Select a network type such as HMO, PPO, or EPO.
6. Select **Active**.
7. Add other relevant information such as effective date or line of business, and then save your changes.
8. From the App Launcher, find and select **Healthcare Facility Networks**.
9. Click **New**.
10. Enter a name for the facility network.
11. For Account, select the business account associated with this facility network.
12. For Payer Network, select the payer network you created earlier.
13. For Practitioner Facility, select a healthcare practitioner facility related to the account you selected.
14. For Practitioner, select the practitioner related to the healthcare practitioner facility.
15. Add other relevant information, and then save your changes.