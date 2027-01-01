---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6cd20c2c77d5e333a9d3fbe2c6a3c49f2620c03d810f2f1d9b2cae4f365c8bd0
title: Add Order Visibility Flexcard to Your Experience Cloud Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_ordervisibility_experience_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_ordervisibility_experience_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ce26ea08a643d25165e530443a68efda1ed0922f7b73d771783de5005113563b
description: Partner users can use the Order Visibility prebuilt app site to view order information for a contact from your Experience Cloud. Add the OrderVisibilityOrderSearch flexcard to your Experience Cloud site.
products:
  - Manufacturing
release: "264"
---
# Add Order Visibility Flexcard to Your Experience Cloud Site

Partner users can use the Order Visibility prebuilt app site to view order information for a contact from your Experience Cloud. Add the OrderVisibilityOrderSearch flexcard to your Experience Cloud site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d48183e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d48183e63 ">To customize an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d48183e63 ">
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
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d48183e63 ">To publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d48183e63 ">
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
3. Open the navigation menu item where you want to add the OrderVisibilityOrderSearch flexcard.
4. Click ![Components navigation item](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/components_experience_cloud_builder.png).
5. Drag the Flexcard onto the desired location on the canvas.
6. In the Flexcard panel, specify these details.
    1. For Flexcard Name, select **OrderVisibilityOrderSearch**.
    2. For Exposed Attributes, enter {“PageType”:“community”}.
7. To publish your changes, click **Publish**, and click **Publish**.
8. Click **Got It**.