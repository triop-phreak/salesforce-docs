---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5ba16ee88ad97672bf5ba7b10dfd90d5dd15bdbdcbbc79387ebc7ee1647239c4
title: Create Filter Groups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/npsp_create_a_filter_group.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.npsp_create_a_filter_group.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0f6c5b035ae9b92ab23a09913ff1a64fee48ea07065cb38f7ff35ac950d55260
description: Find out more about creating filter groups.
products:
  - Nonprofit
release: "264"
---
# Create Filter Groups

Find out more about creating filter groups.

- **[Create a Filter Group](https://help.salesforce.com/s/articleView?id=sfdo.npsp_create_a_filter_group.htm&release=264.0.0&type=5)**  
    Customizable Rollups come with a set of default filter groups. These filter groups work like reports. You set up criteria (filter rules) within the filter group that determines what data to include in your rollup. Filter groups make sure you only roll up the data you really need!
- **[Delete a Filter Rule or Filter Group](https://help.salesforce.com/s/articleView?id=sfdo.npsp_create_a_filter_group.htm&release=264.0.0&type=5)**  
    You can delete a filter rule even if it's used in a filter group with an associated rollup. But, keep in mind that deleting that filter rule will affect that rollup's calculations.
- **[Clone a Filter Group](https://help.salesforce.com/s/articleView?id=sfdo.npsp_create_a_filter_group.htm&release=264.0.0&type=5)**  
    To quickly create a new filter group that is similar to one that already exists, simply clone it. The filter group and all of its filter rules are copied to a new filter group. The new filter group will have the same name as the original, but the word (Clone) is appended to the end.

## Create a Filter Group

Customizable Rollups come with a set of default filter groups. These filter groups work like reports. You set up criteria (filter rules) within the filter group that determines what data to include in your rollup. Filter groups make sure you only roll up the data you really need!

You can create new filter groups or modify the defaults if you need to. You can also delete unused filter groups, but keep in mind that you won't be able to delete any filter group that has been applied to a rollup. You can see which rollups are using a filter group by visiting the filter group detail page.

![The list view showing the default filter groups.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/crlp_default_filter_grp.png)

**A note about filter rules . . .**

The filter rules set the criteria that determines what data to include, so that you only get the data you need. You can include as many as you want, but keep in mind that filter rules use AND criteria only (there is no OR). So, if there is more than one filter rule within a filter group, data will only be included if it matches criteria for all of the rules.

However, filter rules only apply if the object used in the filter rule is the same as the object in the rollup's Rollup Type field. If the filter rule is for an object not listed for a particular rollup type, that rule simply won't apply, but the rest of the rules in the group will. This lets you use a filter group with a soft credit filter on a hard credit rollup, and that soft credit rule doesn't apply but the rest do.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d76245e120">If the Rollup Type is...</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d76245e123">Filter rules using these objects will apply</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="If the Rollup Type is..." class="slds-cell-wrap" style="vertical-align:top;" headers="d76245e120 ">
                <p> Opportunity &gt; Account (Hard Credit)</p>
                <p style="margin-bottom:0;">Opportunity &gt; Contact (Hard Credit)</p>
              </td>

              <td data-label="Filter rules using these objects will apply" class="slds-cell-wrap" style="vertical-align:top;" headers="d76245e123 ">Opportunity</td>

            </tr>
            <tr class="">
              <td data-label="If the Rollup Type is..." class="slds-cell-wrap" style="vertical-align:top;" headers="d76245e120 ">
                <p> Opportunity &gt; Contact (Soft Credit) </p>
                <p style="margin-bottom:0;">Opportunity &gt; Account (Contact Soft Credit)</p>
              </td>

              <td data-label="Filter rules using these objects will apply" class="slds-cell-wrap" style="vertical-align:top;" headers="d76245e123 ">Opportunity, Contact Soft Credit</td>

            </tr>
            <tr class="">
              <td data-label="If the Rollup Type is..." class="slds-cell-wrap" style="vertical-align:top;" headers="d76245e120 ">Opportunity &gt; Account (Account Soft Credit)</td>

              <td data-label="Filter rules using these objects will apply" class="slds-cell-wrap" style="vertical-align:top;" headers="d76245e123 ">Opportunity, Account Soft Credit</td>

            </tr>
            <tr class="">
              <td data-label="If the Rollup Type is..." class="slds-cell-wrap" style="vertical-align:top;" headers="d76245e120 ">
                <p> Payment &gt; Account (Hard Credit)</p>
                <p style="margin-bottom:0;">Payment &gt; Contact (Hard Credit)</p>
              </td>

              <td data-label="Filter rules using these objects will apply" class="slds-cell-wrap" style="vertical-align:top;" headers="d76245e123 ">Payment, Opportunity</td>

            </tr>
            <tr class="">
              <td data-label="If the Rollup Type is..." class="slds-cell-wrap" style="vertical-align:top;" headers="d76245e120 "> Opportunity &gt; Recurring Donations </td>

              <td data-label="Filter rules using these objects will apply" class="slds-cell-wrap" style="vertical-align:top;" headers="d76245e123 ">Opportunity</td>

            </tr>
            <tr class="">
              <td data-label="If the Rollup Type is..." class="slds-cell-wrap" style="vertical-align:top;" headers="d76245e120 "> GAU Allocation &gt; General Accounting Unit </td>

              <td data-label="Filter rules using these objects will apply" class="slds-cell-wrap" style="vertical-align:top;" headers="d76245e123 ">Opportunity, GAU Allocation</td>

            </tr>
          </tbody>
        </table>

1. Click the **NPSP Settings** tab. If you don't see the tab, find it in the App Launcher (![App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/resources-product/images/app_launcher_icon.png)).
2. Click ****Donations** | **Customizable Rollups****.
3. Click **Configure Customizable Rollups**.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_important.png)
    
    Important If you see an error when you click the Configure Customizable Rollups button, your profile may not have access to the CRLP\_RollupUI\_SVC Apex class. For more information, see [Configure Customizable Rollups](https://help.salesforce.com/s/articleView?id=sfdo.npsp_config_custom_rllps.htm&release=264.0.0&type=5 "Configure NPSP versions older than 3.155 for customizable rollups.").
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)
    
    Note If you need to go back to a previous screen while using Customizable Rollups, use the breadcrumbs at the top of the page. The back button will not work; it will always take you back to the NPSP Settings page.
4. Click **View Filter Groups**.
5. Click **New Filter Group**. If you want to edit an existing filter group, click the filter group name, then click **Edit**.
6. Enter a name for the filter group.
7. Enter a detailed description of this filter group. We recommend that you write out exactly how the filter rules within this filter group work. That way, it will be easy for others in your org to understand if this filter group is right for their rollup.
8. Create the filter rules for this group. For each rule:
    1. Select the Object. The available values are Account Soft Credit, Contact Soft Credit, GAU Allocation, Opportunity, and Payment.
    2. Select the specific Field on that object.
    3. Select the Operator. The available options are determined by the type of the selected Field. You'll only see operators that are valid for the field type.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)
        
        Note The **In List** or **Not in List** operators can be used for fields other than picklists—even for text fields! If the Operator is **In List** or **Not in List** and you don't see a picklist, enter values separated by semi-colons.
    4. Enter the value. What you can enter in this field is determined by the Operator you choose.
        
        ![Adding a filter rule for soft credit roles including Matched Donor, Soft Credit, and Household Member](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/crlp_add_filter_rule.png)
9. Click **Add** to add another filter rule.
10. Click **Save**.
    
    ![Filter group for Won Opportunities](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/crlp_filter_group.png)
    
    You can now select your filter group when [creating or editing a Customizable Rollup](https://help.salesforce.com/s/articleView?id=sfdo.npsp_create_a_customizable_rollup.htm&release=264.0.0&type=5 "Find out more about customizable rollups.").

## Delete a Filter Rule or Filter Group

You can delete a filter rule even if it's used in a filter group with an associated rollup. But, keep in mind that deleting that filter rule will affect that rollup's calculations.

You can delete a filter group only if it's not used by any active or inactive rollups. If the filter group has associated rollups, they will be listed on the filter group detail page. Before you can delete, you'll need to remove the filter group from the rollups.

1. Go to the NPSP Settings tab. If you don't see the tab in your org, you can find it from the App Launcher.
2. Click ****Donations** | **Customizable Rollups**** .
3. Click **Configure Customizable Rollups** .
4. Click **View Filter Groups**.
5. Click the name of the filter group.
6. To delete a filter rule:
    1. Click **Edit**.
    2. In the row for the rule, click the down arrow, then click **Delete**.
    3. Click **Delete** again to confirm the deletion.
7. To delete a filter group, click **Delete**, then click **Delete** again to confirm**.**

![A filter group showing that there are Rollups Using This Filter Group (indicating that you can't delete this filter group).](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/crlp_filter_group_with_rollups.png)

## Clone a Filter Group

To quickly create a new filter group that is similar to one that already exists, simply clone it. The filter group and all of its filter rules are copied to a new filter group. The new filter group will have the same name as the original, but the word (Clone) is appended to the end.

1. Click the **NPSP Settings** tab. If you don't see the tab, find it in the App Launcher (![App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/resources-product/images/app_launcher_icon.png)).
2. Click ****Donations** | **Customizable Rollups****.
3. Click **Configure Customizable Rollups**.
4. Click **View Filter Groups**.
5. Click the name of the filter group you want to clone.
6. Click **Clone**.
7. Edit the filter group name and any other details as needed, then click **Save**.