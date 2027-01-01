---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ce5c874644a74b81a2ed58dc89037ec63c7be4be44d99a2cda7ab284f26e2716
title: Create a Delegate Access Definition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_create_delegate_access_definition.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_create_delegate_access_definition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 22689896ff00b03816ea2c155d3812cd170d0c1cd5c714325d112a39d7ba034a
description: Combine a delegated access dataset and a permission set into an access option. Students see these definitions on the portal when delegating access to proxies.
products:
  - Education
release: "264"
---
# Create a Delegate Access Definition

Combine a delegated access dataset and a permission set into an access option. Students see these definitions on the portal when delegating access to proxies.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Required Editions"><caption>Required Editions</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d72955e77">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d72955e77 ">To create a delegate access definition:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d72955e77 ">
              <p>Education Cloud Full Access permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration
                permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_tip.png)

Tip Check out this feature in Salesforce Go! Find a guided setup experience, explore more content, discover related features, and monitor feature usage. See [Discover and Set Up Features With Salesforce Go](https://help.salesforce.com/s/articleView?id=xcloud.setup_salesforce_go.htm&type=5&language=en_US).

To create delegate access definition:

1. From Setup, in the Quick Find box, enter Education Cloud, and then select **Delegated Access Management**.
2. Under Delegate Access Definitions, click **New**.
3. Enter the definition name and description. For example, enter Student academic data as the name and Grants proxy access to student academic and enrollment data as the description.
4. Select a delegate access data set data bundle and its related permission set. For example, select **Student academic data** as the delegate access data set and **Education Cloud for Experience Cloud Access** as the permission set.
5. Select **Active** and **Show On Portal**.
    
    You can’t modify an active delegate access definition.
6. Save your changes.
7. If you no longer need the definition, from the definition’s actions menu, select **Archive**.