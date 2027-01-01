---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 15637e82f0cf2bb3254327198fff9ec18ce444633818c27b2943f507bba5db8c
title: Add an Image from Salesforce CMS to Your LWR Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_data_binding_images.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_data_binding_images.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fa2bfd81e93e184f0ae33b346c785230b776416840ed9c5c52796a2cbc93aa07
description: Add an image from Salesforce CMS to your site page or add to a component that's populated with CMS content.
products:
  - Experiences
release: "264"
---
# Add an Image from Salesforce CMS to Your LWR Site

Add an image from Salesforce CMS to your site page or add to a component that's populated with CMS content.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">LWR sites</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d57454e79">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d57454e79 ">To customize or publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d57454e79 ">
              <ul>
                <li>Create and Set Up Experiences AND View Setup and Configuration AND be a member
                  of the site<p>OR</p>
                </li>

                <li>View Setup and Configuration AND be a member of the site AND have appropriate
                  <a href="https://help.salesforce.com/s/articleView?id=experience.networks_access_control_overview.htm&amp;language=en_US" target="_blank">role-based site access</a>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Before you can add content from an enhanced CMS workspace to your site, add the site as a channel to the workspace. Then make sure that the image you want to add is published in the CMS workspace.

1. In Experience Builder, click **Components**.
2. Drag the **Image** component onto the page. You can also add images from CMS to any component that supports data binding.
3. In the component property panel, click **Select Image from CMS**.
4. Select the image and save your change.

See data binding in action in the [Did You Know Series (English Only)](https://salesforce.vidyard.com/watch/SUwcxSKrE2tNUXeBqtNWFG). You can update an image in Experience Builder without affecting the image that's saved in the CMS workspace. Use the property panel for the component where you add the image to change its size or other properties.