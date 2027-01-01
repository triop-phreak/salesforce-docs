---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e5881132c6d221d5d563418693a8db8975ca2ee5da224bf5b27f1dcd05a31a30
title: Add Warranty Claim Omniscript to Your Experience Cloud Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_warrantyclaims_experience_cloud_builder.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_warrantyclaims_experience_cloud_builder.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b95ae2a72625440f09895e6d5439144c49e98cbcff6dce2f474675c133a37ce7
description: Partner users can use the Warranty Claims prebuilt app from your Experience Cloud site. Add the Omniscript component to your Experience Cloud site and edit its properties accordingly.
products:
  - Manufacturing
release: "264"
---
# Add Warranty Claim Omniscript to Your Experience Cloud Site

Partner users can use the Warranty Claims prebuilt app from your Experience Cloud site. Add the Omniscript component to your Experience Cloud site and edit its properties accordingly.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">

            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d58207e63">User Permissions
              Needed</th>

          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d58207e63 ">To customize an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d58207e63 ">
              <ul>
                <li>Be a member of the site AND have the Create and Set Up Experiences
                  permission<p>OR</p>
                </li>

                <li>Be a member of the site AND have the View Setup and Configuration permission AND be an
                  experience admin, publisher, or builder in that site</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d58207e63 ">To publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d58207e63 ">
              <ul>
                <li>Be a member of the site AND have the Create and Set Up Experiences
                  permission<p>OR</p>
                </li>

                <li>Be a member of the site AND be an experience admin or publisher in that site</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Digital Experiences, and then select **All Sites**.
2. Click **Builder** for the site that you want to customize.
3. Open the navigation menu item where you want to add the Warranty Claim app.
4. Click ![Components navigation item](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/components_experience_cloud_builder.png).
5. Drag the Omniscript to the desired location on the canvas.
6. In the Omniscript panel, specify these details.
    1. For Type, select team.
    2. For SubType, select WarrantyClaim.
    3. For Theme, select lightning.
    4. For Display, select Display.
    5. For Button Variant, select N/A.
    6. For Language, select English.
    7. For Language Direction, select ltr.
7. Publish your changes.
8. Click **Got It**.