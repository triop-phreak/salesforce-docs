---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc3d36a6d6c79b56f3e4506883ecf978c35b1f3dd27749acb04134d7a09924f7
title: Give Contractors Access to the Field Service Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_mobile_contractor_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_mobile_contractor_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8bc4bc685e8d0ead3ad33d476571695fc3237ebef4c3aa5cc4e5f4066211cd2c
description: Assign community and Workforce Scheduling licenses so contractors can log in to the Field Service mobile app and be scheduled.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Give Contractors Access to the Field Service Mobile App

Assign community and Workforce Scheduling licenses so contractors can log in to the Field Service mobile app and be scheduled.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To access the Field Service mobile app, users need the Field Service Mobile user license.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To include contractors in scheduling, users also need the Workforce Scheduling Contractor license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d22710e76">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22710e76 ">To grant access to contractors:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22710e76 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

How you track contract work in Salesforce depends on how you track capacity, assign appointments, exchange data with contractors, and give them access to the Field Service mobile app.

Create an account that represents the contractor, such as Ursa Major Solar Contracting. Then create contacts linked to the account. Create at least one contact for the contractor manager. If other contractors use Experience Builder sites, create a contact for each user.

Depending on the licenses that your organization purchased, you can assign contractors the Customer Community Plus or Partner Community license. If both license types are available, use Partner Community licenses for users who are engaged in sales or distribution with your company. Community licenses are required to access Experience Cloud sites.

To include contractors in scheduling, assign the Workforce Scheduling Contractor User permission set. To give contractors access to work orders, service appointments, and service resource records, assign the Workforce Scheduling Field Resource Permissions permission set.

To give contractors access to the Field Service mobile app, assign the Field Service Mobile permission set license. Create a user profile for contractors, and then configure their object permissions. To set the login URL for contractors, see [Log In Faster to the Field Service Mobile App with Deep Links](https://help.salesforce.com/s/articleView?id=service.wfs_mobile_deep_links.htm&release=264.0.0&type=5 "Use a deep link so contractors open the Field Service mobile app with the login URL already set.").

1. Assign the Workforce Scheduling permission sets.
    
    1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
    2. Click **Workforce Scheduling Contractor User**.
    3. Click **Manage Assignments**, and then click **Add Assignments**.
    4. Select the contractor users, and then click **Assign**.
    5. Repeat these steps for the **Workforce Scheduling Field Resource Permissions** permission set.
    
    Assigning the Workforce Scheduling Contractor User permission set consumes one Workforce Scheduling Contractor license.
2. Create a Field Service Mobile permission set.
    1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
    2. Click **New**.
    3. Enter a label, such as Field Service Mobile Contractor. The API Name field is populated for you.
    4. In the License field, select **Customer Community Plus** or **Partner Community**, matching the contractor's user license.
    5. Save the permission set.
3. Select the Field Service system permissions.
    1. Click **System Permissions**, and then click **Edit**.
    2. Select **Field Service Standard** and **Field Service Mobile**.
    3. Save your changes.
4. Configure the permission set's object permissions.
    1. Click **Object Settings**.
    2. Click an object name, and then set its object and field permissions.
    3. Save your changes.
5. Assign the Field Service Mobile permission set to the contractor users.
    1. Click **Manage Assignments**, and then click **Add Assignments**.
    2. Select the contractor users.
    3. Click **Assign**.
6. Select the **API Enabled** system permission on the contractor's profile or on another assigned permission set.
    1. Click **System Permissions**.
    2. Click **Edit**.
    3. Select **API Enabled**.
    4. Save your changes.