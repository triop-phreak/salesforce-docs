---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 36adacbe41dac50e62b2cfdeaedd3944c92279305248993e94ba23029a2e5073
title: Create an Allow All Policy in Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_create_allow_all_policy.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_create_allow_all_policy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b7ae84aa9bd67e6603df8436f4f411f32aee160f7843e32012f94d0d06887ded
description: To maintain broad user access without enforcing restrictions, create an Allow All policy in Data 360. This policy grants access to objects within the data spaces assigned to users through permission sets.
products:
  - Data 360
release: "264"
---
# Create an Allow All Policy in Data 360

To maintain broad user access without enforcing restrictions, create an Allow All policy in Data 360. This policy grants access to objects within the data spaces assigned to users through permission sets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">

            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d22130e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22130e73 ">To create an Allow All policy:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22130e73 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. In Data Cloud, go to the Data Governance tab.
2. In the left pane, click **Policies**, and then click **New**.
3. Select **Data Access**, and then click **Next**.
4. In Policy Builder, enter a unique policy name and an optional description.
    
    The policy API name is auto-filled based on your policy name, but you can change it.
5. Click **Next**.
6. Select **Rules**, and then select the resources to protect. In the **Resource** dropdown, select **Object**.
    
    By default, the rule applies across all data spaces. As new data spaces are added, these rules apply to their resources.
7. To restrict policies to specific data space scopes, click **Customize Scope**, deselect **Apply to the resources in all Data Spaces in Data Cloud**, and select the desired data spaces.
8. Click **Save**.
9. Select the action you want to take on the resource. From the Action dropdown, select **Allow access**.
10. Define the conditions when this action must take place. From the Take Action On dropdown, select **All Objects**.
11. To apply the policy to users, select **Users**.
12. From the Take Action On dropdown, select **All Users**.
13. Click **Save and Activate**.