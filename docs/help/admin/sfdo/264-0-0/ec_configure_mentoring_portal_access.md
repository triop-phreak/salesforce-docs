---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7525e5107af183600a8cff589c1d135c983b827a1ace5260dc3413b5335e3786
title: Configure Mentoring Portal Access
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_configure_mentoring_portal_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_configure_mentoring_portal_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4a473c2df52097b733a2c3a42f267939804ace97788a8a4564a028008b88fc0d
description: After you set up your Education Cloud Mentoring portal, assign Mentoring participants, preview the site, and then activate the site.
products:
  - Education
release: "264"
---
# Configure Mentoring Portal Access

After you set up your Education Cloud Mentoring portal, assign Mentoring participants, preview the site, and then activate the site.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

- **[Assign Mentoring Participants to the Portal](https://help.salesforce.com/s/articleView?id=sfdo.ec_configure_mentoring_portal_access.htm&release=264.0.0&type=5)**  
    Add the mentor and mentee profiles as members of the Experience Cloud site that you're using for your Mentoring portals.
- **[Preview, Test, and Activate the Site](https://help.salesforce.com/s/articleView?id=sfdo.ec_configure_mentoring_portal_access.htm&release=264.0.0&type=5)**  
    After configuration, preview and test your site to make sure it's working the way that you want. Then, activate the site to make it available to users.

## Assign Mentoring Participants to the Portal

Add the mentor and mentee profiles as members of the Experience Cloud site that you're using for your Mentoring portals.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d89985e120">User Permission Needed</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d89985e122">&nbsp;</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permission Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d89985e120 ">To assign mentoring participants to a mentoring portal:</td>
                <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d89985e122 ">
                  <p>Education Cloud Full Access</p>
                  <p>AND</p>
                  <p>Create and Set Up Experiences</p>
                  <p>AND
                  </p>
                  <p>View Setup and Configuration
                  </p>
                  <p>AND
                  </p>
                  <p style="margin-bottom:0;">Be a member of the site AND View Setup and Configuration AND an experience admin, publisher, or builder in that site
                  </p>
                </td>
              </tr>
            </tbody>
          </table>

1. From Setup, in the Quick Find box, enter Digital Experiences, and then select **All Sites**.
2. Next to your site, click **Workspaces**, and then select **Administration**.
3. Click **Members**.
4. Under Select Profiles, for Search, select **Customer**.
5. Add the profiles to the Selected Profiles list.
    1. For a single portal, add both the Mentor and Mentee profiles.
    2. For a separate mentee portal, add your mentee profile.
    3. For a separate mentor portal, add your mentor profile.
6. Save your changes.

## Preview, Test, and Activate the Site

After configuration, preview and test your site to make sure it's working the way that you want. Then, activate the site to make it available to users.

See Also:

- [Preview Your Experience Builder Site](https://help.salesforce.com/s/articleview?id=experience.community_designer_preview.htm&type=5)
- [Activate Your Site](https://help.salesforce.com/s/articleview?id=experience.networks_publish.htm&type=5)