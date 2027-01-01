---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 393ee9a2b047ea7ba7765a6ebf30c98bbddb04564a4ff307570ae3d5194508e0
title: Create Records for Healthcare Organizations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_create_records_for_healthcare_organizations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_create_records_for_healthcare_organizations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1d5d62580d9ec6ce0675de74de144cd6783a4ec009cc97be4e0b2c97bd641393
description: Create a business account record to represent a healthcare facility as an organization and create a healthcare provider record to represent what the organization does.
products:
  - Life Sciences
release: "264"
---
# Create Records for Healthcare Organizations

Create a business account record to represent a healthcare facility as an organization and create a healthcare provider record to represent what the organization does.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud or Life Sciences Cloud, and Einstein GPT Platform and Einstein GPT Prompt Builder Add-On licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d172655e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d172655e67 ">To use Provider Relationship Management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d172655e67 ">Health Cloud Provider Relationship Management</td>

          </tr>
        </tbody>
      </table>

Healthcare provider records store business-level details about the healthcare organization or person, such as the provider type.

1. From the App Launcher, find and select **Accounts**.
2. Click **New**.
3. Select the appropriate business account record type for the provider organization.
4. Enter the name of the organization.
5. Enter the organization's address and contact information.
6. Save your changes.
7. Add a business identifier for the account such as the National Provider Identification (NPI) number.
    1. From the account's related list, go to Identifiers and click **New**.
    2. For Parent Record, verify the account is selected.
    3. For ID Value, enter the identifier value specific to your country or region.
    4. Save your changes.
8. From the App Launcher, find and select **Healthcare Providers**.
9. Click **New**.
10. For Healthcare Provider Name, enter the organization's name.
11. For Account, select the business account you created for the organization earlier.
12. Enter optional data such as the provider type. For example, select Hospital for the provider type.
13. For Status, select **Active** to show the provider's current status is active.
14. Save your changes.