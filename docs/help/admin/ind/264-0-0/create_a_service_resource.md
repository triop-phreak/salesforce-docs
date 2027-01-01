---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bfef15f0fd4324c2f3992c148ed78c5e5f0a0d885b30df5eb94d7ced679c5e9d
title: Create Service Resources for Providers and Assets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/create_a_service_resource.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.create_a_service_resource.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4bf7b39d70e8f23b93120a9a1643c77e1fbf6d1724805ad3b7c96d5f75412ec2
description: For provider scheduling, create service resource records to represent providers. For asset scheduling, create service resources to represent assets. You can then associate these resources with territories and visit types.
products:
  - Health
release: "264"
---
# Create Service Resources for Providers and Assets

For provider scheduling, create service resource records to represent providers. For asset scheduling, create service resources to represent assets. You can then associate these resources with territories and visit types.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d108153e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d108153e66 ">To use Salesforce Scheduler</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d108153e66 ">
              <p>Schedulable resource add-on</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Salesforce Platform Starter license</p>
            </td>

          </tr>
        </tbody>
      </table>

Although providers are already represented as contacts or person accounts for Intelligent Appointment Management, you must also represent them as service resources for Salesforce Scheduler.

1. For asset scheduling, if you haven’t already done so, add the Asset field to the service resource page layout.
2. From the App Launcher, find and select **Salesforce Scheduler Setup**.
    
    This app opens up multiple object tabs, including Service Territories, Service Resources, Work Types, and Operating Hours.
3. Go to the Service Resources tab.
4. Click **New**.
    1. For provider scheduling, select a provider user and enter a resource name—typically, the user's name. For Resource Type, select **Technician**.
    2. For asset scheduling, select an asset and enter a resource name. For Resource Type, select **Asset**.
    3. Select **Active** to be able to assign the resource to appointments.
5. Save your changes.