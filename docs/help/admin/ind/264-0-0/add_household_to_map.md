---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7d9600da6f369da7c6fcdad5895cb0450439d2c169a31f62dd6ffeed21eab751
title: Add a Household to the Map
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/add_household_to_map.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.add_household_to_map.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ad7de0add323dd1d6bf73bc210d0526a64ca877775b208972b23f2354d487c41
description: It’s quick and easy to add a patient or member's household to the map.
products:
  - Health
release: "264"
---
# Add a Household to the Map

It’s quick and easy to add a patient or member's household to the map.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d149796e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d149796e66 ">To edit household membership:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149796e66 ">Health Cloud Standard</td>

          </tr>
        </tbody>
      </table>

1. On the Household tab, click **Add Household**.
2. In the New Account Contact Relationship modal, select an existing household account.
3. Don’t edit the name in the Contact field.
4. Select the role for the household.
5. Save your work.
    
    The Use Standard Trigger metadata type for Account-Contact Relationship Triggers can speed up relationship calculations for Accounts and Contacts. To see these fields update faster, go to the Custom Metadata Types page in Setup, and click **Manage Records** next to **Use Standard Trigger**. Then click **Edit** next to **Account Contact Relationship Trigger**. On the Use Standard Trigger (Managed) page, turn on the **Active** checkbox, and save your changes.