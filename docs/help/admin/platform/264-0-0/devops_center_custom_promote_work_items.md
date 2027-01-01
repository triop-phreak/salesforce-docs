---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 33f574aab7df24bcfbb280c9a1b2d1492503fd49cae3595cd0ea563e1e0d25bd
title: Promote Individual Work Items from a Stage
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_custom_promote_work_items.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_custom_promote_work_items.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cac5d055cfdb33050f3d8fea234d40181ff3769463a6690c1039755292527bac
description: Move approved work items forward without waiting for the entire stage to be ready. Select specific work items for promotion, while others remain in their current stage until they’re ready.
products:
  - Salesforce Platform
release: "264"
---
# Promote Individual Work Items from a Stage

Move approved work items forward without waiting for the entire stage to be ready. Select specific work items for promotion, while others remain in their current stage until they’re ready.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong> (API access required), <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not Available in: <strong>Government Cloud Plus</strong>. Contact your Salesforce account executive for more details.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not available in: <strong>EU Operating</strong> Zone. EU Operating zone is a special paid offering that provides an enhanced level of data residency commitment. Lifecycle Center <em>is</em> supported in orgs in the EU that aren’t part of EU OZ, per standard product terms and conditions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d22951e92">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22951e92 ">To promote individual work items:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22951e92 ">Lifecycle Center Deployment Manager</td>

          </tr>
        </tbody>
      </table>

1. Go to the Pipelines tab, and identify the stage that contains the work items you want to promote.
2. On that pipeline stage, click ![Dropdown icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/devops_center/images/next_gen_dropdown_icon.png), and then select **Select Work Items to Promote**.
    
    ![Custom promotion option in the pipeline stage dropdown list.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/devops_center/images/next_gen_devops_center_select_wi.png)
3. In the Custom Promotion window, click **Prepare** for each work item you want to promote.
    
    This action creates a branch and change request for your work items.
    
    ![Custom promotion window with ready to promote work items](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/devops_center/images/next_gen_custom_promotion.png)
4. Click **Next**.
5. If Lifecycle Center detects no conflicts or shared components, select the changes and the Apex tests to run, then promote the changes.
6. If Lifecycle Center detects a dependency, select one of these options:
    - Combine work items: Lifecycle Center merges the identified work items in a dependency-safe order. See [Combine Work Items in Lifecycle Center](https://help.salesforce.com/s/articleView?id=platform.devops_center_combine_work_items.htm&release=264.0.0&type=5 "Use combine work items to prevent conflicts when promoting individual work items with custom promotion. When work items in a stage share metadata or depend on each other, promoting them individually results in conflicts or blocked promotions.").
    - Continue with custom promotion: Proceed with the current selection. This option may result in a conflict or failure that requires a manual fix in the source control repository. See [Review and Resolve Conflicts in Your Source Control](https://help.salesforce.com/s/articleView?id=platform.devops_center_promotion_resolve_conflicts_github.htm&release=264.0.0&type=5 "In cases where Lifecycle Center can’t combine work items or you choose not to combine, Lifecycle Center blocks the promotion. In this case, you manually edit the files directly in your source control to resolve the conflict in the affected branch.").

#### See Also

- [Promote Work Items](https://help.salesforce.com/s/articleView?id=platform.devops_center_promote_work_items.htm&release=264.0.0&type=5 "Move your work items through a predefined sequence of pipeline stages, guiding them from development to production. ")
- [Combine Work Items in Lifecycle Center](https://help.salesforce.com/s/articleView?id=platform.devops_center_combine_work_items.htm&release=264.0.0&type=5 "Use combine work items to prevent conflicts when promoting individual work items with custom promotion. When work items in a stage share metadata or depend on each other, promoting them individually results in conflicts or blocked promotions.")
- [Promotion Options](https://help.salesforce.com/s/articleView?id=platform.devops_center_promotion_options.htm&release=264.0.0&type=5 "The available promotion options depend on if you’re promoting individual work items, work item bundles, or performing a validate-only deployment.")