---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8224809158d92e09b9fbf84e4371bffc9abaa28d6a86a1c450428f7631c1170d
title: Create Records for Healthcare Practitioners
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_create_records_for_healthcare_practitioners.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_create_records_for_healthcare_practitioners.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a37d3161db0eef4016cc74d957f122a7535f8061c69d544b772bdd3e5b8fe06
description: Create a person account record to represent a healthcare practitioner as a person and create a healthcare provider record to represent what the practitioner does.
products:
  - Health
release: "264"
---
# Create Records for Healthcare Practitioners

Create a person account record to represent a healthcare practitioner as a person and create a healthcare provider record to represent what the practitioner does.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d219711e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d219711e66 ">To use Provider Relationship Management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d219711e66 ">Health Cloud Provider Relationship Management</td>

          </tr>
        </tbody>
      </table>

Healthcare provider records store business-level details about the healthcare organization or person, such as the provider type.

1. From the App Launcher, find and select **Accounts**.
2. Click **New**.
3. Select the appropriate person account record type for practitioners.
4. Enter the practitioner's first name and last name, and salutation if appropriate.
5. Enter optional data such as the practitioner's address and contact information, and then save your changes
6. From the App Launcher, find and select **Healthcare Providers**.
7. Click **New**.
8. For Healthcare Provider Name, enter the practitioner's full name.
9. For Practitioner, select the contact that represents the practitioner.
    
    If you use Provider Search, you must leave the Account field empty to prevent provider search sync issues. For details, see [Set Up Data for Provider Search](https://help.salesforce.com/s/articleView?id=ind.admin_create_provider_search_data.htm&release=264.0.0&type=5 "Create records for practitioners and facilities that contain the basic information your users need in provider search results.").
10. Enter optional data such as the provider type and provider class. For example, select Medical Doctor for the provider type and select Solo Practitioner for the provider class.
11. For Status, select **Active** to show the provider's status is active.
12. Save your changes.