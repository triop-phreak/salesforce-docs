---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8cf8e53c422747b2cd5759304975153a1e74134607cd6f465a2fcc44ee0adf18
title: Configure MCG Assessments for Experience Cloud Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_integrated_care_management_mcg_assessments_experience_sites_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_mcg_assessments_experience_sites_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1d75776cecfed80e01a1485f7781818ac17d6c45c8d417802afe913512dd295d
description: To enable community users to complete MCG assessments on Experience Cloud sites,add the External User Assessments component to your site, configure the external assessment integration definition for MCG assessments, and assign the required permissions.
products:
  - Health
release: "264"
---
# Configure MCG Assessments for Experience Cloud Site

To enable community users to complete MCG assessments on Experience Cloud sites,add the External User Assessments component to your site, configure the external assessment integration definition for MCG assessments, and assign the required permissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d155089e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d155089e68 ">To use Experience Cloud for Health Cloud:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d155089e68 ">Customer Community for Health Cloud or Customer Community Plus for Health Cloud add-on
              license</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d155089e68 ">To use Experience Cloud for Assessments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d155089e68 ">Assessment Envelope for Community Users permission set</td>

          </tr>
        </tbody>
      </table>

1. Create an external credential, a named credential, a permission set with the external credential principal access enabled, and an integration definition. See [Set Up Your Org for MCG Assessments and Care Guidelines](https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_mcg_setup.htm&type=5&language=en_US).
2. To enable access to MCG assessments for community users, configure your Experience Cloud site with the External User Assessments component. See [Set Up Assessments for an Experience Cloud Site](https://help.salesforce.com/s/articleView?id=ind.hc_assessment_set_up_an_experience_cloud_site.htm&type=5&language=en_US).
3. Assign community users the permission set you created with the external credential principal access enabled.
    1. From Setup, in the Quick Find box, enter Users and select **Users**.
    2. Click the community user you want to assign the permission set to.
    3. Click **Permission Set Assignments**.
    4. Move the permission set to the Enabled Permission Sets section.
    5. Save your changes.
4. To enable access to MCG assessments on Experience Cloud sites, assign Read access for the External Assessment Definition object to community users.
5. Create a Read Only sharing rule for the External Assessment Definition object.
    1. From Setup, in the Quick Find box, enter Sharing Settings and select **Sharing Settings**.
    2. Find and select External Assessment Definitions.
    3. In the Sharing Rules related list, click **New**.
    4. Enter the label name and rule name.
    5. For the rule type, select **Based on criteria**.
    6. Specify the field, operator, and value criteria that records must match to be included in the sharing rule.
    7. For Share with, select **Public Groups**, then **All Customer Portal Users**.
    8. For Access Level, select **Read Only**.
    9. Save your changes.

Care managers can now send MCG assessments for community members to complete on Experience Cloud sites. After a member completes an assessment, the status of the corresponding Assessment Envelope Item is updated to Pending Review. The care manager reviews the completed assessment and then submits it.