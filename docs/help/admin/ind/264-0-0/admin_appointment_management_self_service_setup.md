---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 72d4a7a73e5458bff262f5db70754cd69b28b6f0a8a1a884a377ef9b409777ef
title: Create a Site for Scheduling Appointments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_appointment_management_self_service_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_appointment_management_self_service_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 30ca2ac6251f82d1d9ce00f4da444e8c51ba715b8de2862856b962a783b9f5d6
description: Enabling digital experiences is the first step to creating an Experience Cloud site. After you create the site, add site members and set up the required permissions.
products:
  - Health
release: "264"
---
# Create a Site for Scheduling Appointments

Enabling digital experiences is the first step to creating an Experience Cloud site. After you create the site, add site members and set up the required permissions.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d163219e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d163219e66 ">To use Health Cloud for Communities</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d163219e66 ">
              <p>Health Cloud For Community add-on license</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customer Community or Customer Community Plus add-on license</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Digital Experiences, then select **Settings**.
2. Select **Enable Digital Experiences**.
3. Type a domain name and click **Check Availability**. If the domain name is available, click **Save**, **OK**, and then **Open**.
4. From Setup, under **Digital Experiences**, click **All Sites**.
5. Click **Workspaces** next to an existing site or click **New** to create a site. Complete these steps only if you're creating a new site.
    1. Select a template such as Build Your Own (Aura), and then click **Get Started**.
    2. Enter a name and a URL for the site.
    3. Click **Create**.
6. Select the Administration workspace, and then add profiles as site members.
    1. Click **Members**.
    2. Under Select Profiles, select All in the Search dropdown, and then move the System Administrator profile and your cloned Customer Community profile from the Available Profiles list to the Selected Profiles list. The cloned profile is based on the Customer Community Plus User or Customer Community User profile. See [Create a Profile and Assign Permissions to Authenticated Users for Self-Scheduling](https://help.salesforce.com/s/articleView?id=ind.hc_admin_appointment_management_self_scheduling_profile_perms.htm&release=264.0.0&type=5 "Give authenticated users access to the permissions, objects, and fields required to schedule their own appointments.").
    3. Save your changes.
7. Assign the permissions required for patients and providers to access the Experience Cloud site.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d163219e244">Permission Type</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d163219e247">Details</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d163219e244 ">Permission sets</td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d163219e247 ">
                  <ul>
                    <li>Health Cloud Appointment Self-Service</li>

                    <li>OmniStudio User</li>

                    <li>Salesforce Scheduler Resource. For details about creating this permission
                      set, see <a href="https://help.salesforce.com/s/articleView?id=ind.admin_appointment_management_providers.htm&amp;release=264.0.0&amp;type=5" title="To make a provider available for appointment scheduling, edit the Salesforce Scheduler permission set and then assign the permission set to all relevant providers.">Make Providers Available for Appointment Scheduling</a>.</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d163219e244 ">Permission set licenses</td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d163219e247 ">
                  <ul>
                    <li>HealthCloud For Community</li>

                    <li>Health Cloud Platform</li>

                    <li>Salesforce Scheduler</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>
8. Give Experience Cloud site users the ability to upload files, such as an image of an insurance card.
    1. In Setup, in the Quick Find box, enter Salesforce Files, and then select **General Settings** under Salesforce Files.
    2. If **Allow site guest users to upload files** isn’t already selected, select it and then save your changes.