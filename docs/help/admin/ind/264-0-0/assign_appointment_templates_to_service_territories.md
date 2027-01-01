---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f0fa8433668400b2163112e5b4df7c88a464744fb1825e2106ccf9e07d9c4be0
title: Assign Visit Types to Service Territories
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/assign_appointment_templates_to_service_territories.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.assign_appointment_templates_to_service_territories.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d59ecfe19bd34bf97d9f004c56a7a7a9ac34bcfde31fb22c8885ac1366ab8b53
description: Map each visit type (work type) to a service territory.
products:
  - Health
release: "264"
---
# Assign Visit Types to Service Territories

Map each visit type (work type) to a service territory.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d252118e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d252118e66 ">To use Salesforce Scheduler</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d252118e66 ">
              <p>Schedulable resource add-on</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Salesforce Platform Starter license</p>
            </td>

          </tr>
        </tbody>
      </table>

1. On a work type record page, go to the Service Territory Work Types related list.
    
    If this related list isn't present, you can add it:
    
    1. Click the Setup icon and select **Edit Object**.
    2. Click **Page Layouts**, then **Work Type Layout**.
    3. On the palette, click **Related Lists**.
    4. Drag **Service Territory Work Types** to the Related Lists section of the canvas.
    5. Click **Save**. When you see the prompt to overwrite, click **Yes**.
    6. Return to the work type record page and refresh the browser.
2. In the Service Territory Work Types related list, click **New**.
3. Select a service territory.
4. Save your changes.