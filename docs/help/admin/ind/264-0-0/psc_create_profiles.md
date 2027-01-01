---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fceda0ffe36d0a419c7e2e2dc480f59b98a55365097d9837ffba8a8d77383374
title: Set Up User Profiles for Public Sector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_create_profiles.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_create_profiles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b73da81cb285162f4377e1e66cfa7ccd63dd7c42e453f5730832ca45882c5d2f
description: Create profiles for the intake officers, application reviewers, inspectors, and other employees who use Public Sector.
products:
  - Public Sector
release: "264"
---
# Set Up User Profiles for Public Sector

Create profiles for the intake officers, application reviewers, inspectors, and other employees who use Public Sector.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d32730e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32730e63 ">To create user profiles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32730e63 ">Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

Set up profiles to define how users access and interact with objects and data in your org. To streamline profile creation, clone an existing profile and then customize permissions in the new profile. For example, clone the Standard User profile to create Compliance Officer, Intake Officer, Inspection Manager, and Inspector profiles.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)

Note When configuring profiles, some admins prefer to work in the enhanced profile user interface while others prefer the original profile user interface. You can switch between the two in Setup, on the User Management Settings page. These instructions assume you're working with the enhanced profile user interface.

1. From Setup, in the Quick Find box, enter Profiles and then select **Profiles**.
2. For the Standard User profile, click **Clone**.
3. For Profile Name, enter text to identify the type of user. For example, enter Reviewer or Compliance Manager.
4. Save your changes.
5. Customize permissions for the profile as desired, and save your changes.

You can now create users based on this profile.

#### See Also

- [Profiles](https://help.salesforce.com/s/articleView?id=platform.admin_userprofiles.htm&type=5&language=en_US)
- [View and Assign Permission Sets in Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_admin_concept_psc_permsets.htm&release=264.0.0&type=5 "Understand permission sets in Public Sector and how to assign them to users.")