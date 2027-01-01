---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd485189e0eae8e10c42da952c66e3b87cd7667198e7c851193ed2003f70f048
title: Create a Household Account
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/household_create_household.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.household_create_household.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2c46c56e80ec093f3c3125bd818a1eaead7edab63bffed17d92dcd559d8037cf
description: Just as a house and its occupants make up a household unit, a household record type and its associated contacts make up a household in Salesforce. Create a household before you add it to the household map.
products:
  - Health
release: "264"
---
# Create a Household Account

Just as a house and its occupants make up a household unit, a household record type and its associated contacts make up a household in Salesforce. Create a household before you add it to the household map.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d234053e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d234053e69 ">To edit household membership:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d234053e69 ">Health Cloud Standard</td>

          </tr>
        </tbody>
      </table>

To see if a patient's household exists, check the picklist values for the Add Household button. If the household doesn’t exist, create it.

1. In Salesforce Classic, click **Create Household** below the patient’s name. In Lightning Experience, click **\+ Add Household**.
2. Define a new Account Contact Relationship. In Account, click **\+ New Account**.
3. Select the Household account record type, and click **Next**.
4. For Account Name, enter the name of the household.
5. Enter the rest of the information that your organization uses.
6. Save your work.
7. Navigate back to the new Account Contact Relationship modal, and save your changes.