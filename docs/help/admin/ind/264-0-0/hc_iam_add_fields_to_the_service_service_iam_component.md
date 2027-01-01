---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2a10527509bb4895947de3949a168d5df633890a8c69dd2b74fed66f6ea6eac3
title: Create a Provider Portal Page on Your Experience Cloud Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_iam_add_fields_to_the_service_service_iam_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_iam_add_fields_to_the_service_service_iam_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 258f09ad1ec076dc37e1b2757ed79ee8b9059f86b70228a9c274165b41102d05
description: Give providers the ability to log in to your Experience Cloud site and schedule appointments. Add the Healthcare Appointment Scheduler component to a provider portal page, and add fields such as provider language and gender.
products:
  - Health
release: "264"
---
# Create a Provider Portal Page on Your Experience Cloud Site

Give providers the ability to log in to your Experience Cloud site and schedule appointments. Add the Healthcare Appointment Scheduler component to a provider portal page, and add fields such as provider language and gender.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> editions with Health Cloud and Health Cloud for Community or Health Cloud Community Plus license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d25954e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25954e60 ">To customize an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25954e60 ">
              <p>Be a member of the site AND Create and Set Up Experiences</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Be a member of the site AND View Setup and Configuration AND be an experience admin,
                publisher, or builder in that site</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25954e60 ">To publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25954e60 ">
              <p>Be a member of the site AND Create and Set Up Experiences</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Be a member of the site AND an experience admin or publisher in that site</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25954e60 ">To use Intelligent Appointment Management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25954e60 ">Health Cloud Appointment Management</td>

          </tr>
        </tbody>
      </table>

Before you add fields to the Healthcare Appointment Scheduler component, verify that your sharing settings for community users allow read access to the fields that you plan to add.

1. In Experience Builder, on your Experience Cloud site, create a standard page for providers to use to schedule appointments.
2. Drag the Healthcare Appointment Scheduler component from the Components panel onto your provider portal page.
3. Select the component, and then, in component properties, click **Add Field**.
    
    Each time you click Add Field, any fields configured since the component was last updated are added. Click Add Field multiple times to see all the available fields. The Add Field button appears unavailable after all fields have been added.
4. Remove the fields that you don’t want to display on the provider portal.
5. Select **Preview**.
6. Check that the new fields you added appear at the end of the Filters list.
7. Click **Back to Builder**.
8. Click **Publish** to show the changes on your Experience Cloud site.

#### See Also

- [_Salesforce Help_: Customize Sites with Experience Builder](https://help.salesforce.com/s/articleView?id=experience.community_designer_overview.htm&type=5&language=en_US)