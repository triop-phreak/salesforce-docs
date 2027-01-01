---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e59a308387af36d799a70d5457dc3c6aadfacab6d688d582d3fd3ab6bed624de
title: Give Guest Users Access to Provider Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_provider_search_enable_guest_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_provider_search_enable_guest_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 082fbfebff6429a36ad1dfab79922ac55bdc62a123ad6992374b90ce64599579
description: Give guest users on your Experience Cloud site a way to search for healthcare providers by specialty, location, and other factors. Turn on Provider Search for guest users and assign the profile, permission sets, and object access needed to view providers.
products:
  - Health
release: "264"
---
# Give Guest Users Access to Provider Search

Give guest users on your Experience Cloud site a way to search for healthcare providers by specialty, location, and other factors. Turn on Provider Search for guest users and assign the profile, permission sets, and object access needed to view providers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud or
                Life Sciences Cloud and the Health Cloud Customer Community or Health Cloud Customer
                Community Plus license</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d78313e68">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d78313e68 ">To administer Health Cloud:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d78313e68 ">Health Cloud Foundation permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d78313e68 ">To assign Read access to objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d78313e68 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d78313e68 ">To create sharing rules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d78313e68 ">Manage Sharing</td>

          </tr>
        </tbody>
      </table>

When you create an Experience Cloud site, Salesforce creates a profile, a user record, and sharing mechanisms that are available only to guest users. All guest visitors to a public site share a guest user record (one per site) and have the same access level. For this reason, be careful and thoughtful before you share data with guest users.

## Enable Provider Search Guest User Org Preference

Turn on Provider Search for guest users on an Experience Cloud site so they can search for providers and view provider relationship cards.

1. From Setup, in the Quick Find box, enter Provider Search, and then select **Provider Search Settings**.
2. Click the Guest Experience tab, and then enable Provider Search for Guest Users.
3. Click **Assign Owner**.
4. Select an owner for the Care Provider Searchable Field records.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note We recommend assigning an admin user as the record owner. To share the records with a guest user, the owner of the record is required to have a role. By default, the Autoproc User owns the Care Provider Searchable Field records, and that user can’t have a role. Make sure that the user you select as the new owner has a role and has Read access on the Care Provider Searchable Field object.
5. Click **Assign**.

## Give the Guest User Profile Access to Provider Search Objects

Configure the guest user profile to have read access to objects used in Provider Search.

1. Edit the Guest User read access for Provider Search objects and fields.
    1. From Setup, enter Digital Experiences in the Quick Find box, then select **All Sites**.
    2. Click **Builder** for the site that contains the provider search component that guest users need access to.
    3. Select the **Settings** icon in the navigation panel and click **General**.
    4. For Public Access, select **Guest users can see and interact with the site without logging in**.
    5. Under Guest User Profile, click the profile name to go to the org Profile page in Setup. You can close the Experience Cloud site builder.
    6. From the Profile Detail page, click **Edit**, and then scroll to the Standard Object Permissions section.
    7. Grant guest users Read access to these Provider Search objects.
        
        | Object Name |
        | --- |
        | Care Provider Searchable Field |
        | Care Specialties |
        | Care Taxonomies |
        | Contacts |
        | Healthcare Payer Networks |
        | Healthcare Practitioner Facilities |
        | Healthcare Providers |
        | Healthcare Provider NPIs |
        | Operating Hours |
        | Person Languages |
    8. **Save** your work.
2. Scroll to the Field-Level Security section. For each object in the table, click View and grant Read access to the fields listed in the table.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col> <col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Object</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Field</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Care Provider Searchable Field</td><td class="slds-cell-wrap" style="vertical-align:top;">All Fields displayed on provider relationship cards</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Care Specialty</td><td class="slds-cell-wrap" style="vertical-align:top;">Specialty Type</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Care Taxonomies</td><td class="slds-cell-wrap" style="vertical-align:top;">Taxonomy Type</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Contact</td><td class="slds-cell-wrap" style="vertical-align:top;">Gender</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Healthcare Payer Network</td><td class="slds-cell-wrap" style="vertical-align:top;">Network Type</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Healthcare Practitioner Facility</td><td class="slds-cell-wrap" style="vertical-align:top;">Custom fields configured in Care Provider Search Config</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Healthcare Provider</td><td class="slds-cell-wrap" style="vertical-align:top;">Provider Type and custom fields configured in Care Provider Search Config</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Healthcare Provider NPI</td><td class="slds-cell-wrap" style="vertical-align:top;">Active, Name, NPI, NPI Type</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Operating Hours</td><td class="slds-cell-wrap" style="vertical-align:top;">Description, Name, and Time Zone</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Person Language</td><td class="slds-cell-wrap" style="vertical-align:top;">Language</td></tr></tbody></table>
3. If your site uses Criteria-Based Search and Filter, assign the required permissions.
    1. Assign the Criteria-Based Search and Filter for Experience Cloud permission set to the guest user profile.
    2. If your site displays search results as cards, create a custom permission set that gives read access to OmniStudio objects. See [Grant Digital Experience Guest Users OmniStudio Access](https://help.salesforce.com/s/articleView?id=xcloud.os_grant_digital_experience_guest_users_omnistudio_access_7519.htm&type=5&language=en_US). Then assign this custom permission set to the guest user profile.
4. **Save** your work.

## Create Sharing Rules for Provider Search Guest Users

Create a sharing rule for the Care Provider Searchable Field record to give the Provider Search guest user access to read these records.

1. From Setup, in the Quick Find box, enter Sharing Settings, then select **Sharing Settings**.
2. Scroll down to the Care Provider Searchable Field Sharing Rules, and then click **New**.
3. Enter the Label name. We suggest Share Provider Search Records.
4. Keep the default Rule Name.
5. Select the Rule Type **Guest user access, based on criteria**.
6. Enter rule criteria.
    
    If you use the Provider Search component on your site, enter Unique Key not equal to null.
    
    If you use the Criteria-Based Search and Filter component on your site, enter Created by Starts with 005.
    
    Add criteria to filter publicly available records as needed. Without additional criteria, all the searchable object records are publicly available.
7. In Additional Options, select **Include records owned by high-volume users**.
8. Select to share with the Provider Search Guest User.
9. Set the Access Level to **Read Only**.
10. Save your work.

#### See Also

- [Sharing Rules](https://help.salesforce.com/s/articleView?id=platform.security_about_sharing_rules.htm&type=5&language=en_US)