---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 87559db74a0974944e89daecf29e3a1fdfbdf820e8e21dc637153b3eac7ee82f
title: Set Up Assessments for an Experience Cloud Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_assessment_set_up_an_experience_cloud_site.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_assessment_set_up_an_experience_cloud_site.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4c50634a5bb541e03943b2b03a52acb304418b1b5689e9612024014478ba6f59
description: Add the assessment component to an Experience Cloud site.
products:
  - Health
release: "264"
---
# Set Up Assessments for an Experience Cloud Site

Add the assessment component to an Experience Cloud site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and a Customer Community for Health Cloud or Customer Community Plus for Health Cloud license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d95689e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d95689e60 ">To use Experience Cloud for Health Cloud:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d95689e60 ">
              <p style="margin-bottom:0;">Customer Community for Health Cloud or Customer Community Plus for Health Cloud add-on
                license</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d95689e60 "> To use Experience Cloud for Assessments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d95689e60 ">Assessment Envelope for Community Users permission set</td>

          </tr>
        </tbody>
      </table>

Digital Experiences must be enabled to complete these steps.

1. From Setup, enter Digital Experiences in the Quick Find box, then select **All Sites**.
2. Click **Builder** next to an existing site or click **New** to create a site.
    1. Select the **Customer Account Portal Template**.
    2. Enter the **Name**. We suggest Patients.
    3. Enter the **URL**. We suggest patients.
    4. Click **Create**.
    5. Click **Builder**.
3. In the Builder navigation bar, click the dropdown next to the page name.
4. Create a page for the assessment component.
    1. Click **New Page**.
    2. Use a **Standard** page with a **Flexible Layout**.
    3. Enter the **Page Name**. We suggest Assessments.
    4. Enter the **URL**. We suggest assessments.
    5. Enter the **API Name**. We suggest Assessments.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
        
        Note The Builder appends the API name you enter with \_\_c so that your API name uses the appropriate format. For example, if you enter Assessments, the API name for the page is Assessments\_\_c.
5. On the Assessment page, add the **External User Assessments** component.
6. To enable access to MCG assessments, in the properties panel for the External User Assessments component, enter the MCG integration definition in the External Assessment Integration Definition field.
7. **Publish** the Experience site.
8. Navigate to the Administration Workspace and add profiles and permission sets.
    1. In Setup, in the Quick Find box, enter Digital Experiences, and then select **All Sites**.
    2. Select **Workspaces** next to the assessment’s Experience site.
    3. Click the Administration tile.
    4. Click **Members**.
    5. Add the System Administrator and Care Coordinator profiles to the **Selected Profiles**.
    6. Add the Health Cloud Admin, Health Cloud Permission Set License, and Health Cloud Standard permission sets to the **Selected Permission Sets**.
    7. **Save** your work.
9. On the Administration panel, click **Settings** and **Activate** the Experience site.

#### See Also

- [_Salesforce Help_: Set Up and Configure Your Org for Experience Cloud Sites](https://help.salesforce.com/s/articleView?id=products.networks_setup_maintain_communities.htm&type=5&language=en_US)