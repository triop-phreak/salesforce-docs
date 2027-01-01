---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 49466766dc8894988e5c46352d35521dcc140e2aada67353685e2242f36799c2
title: Create a Path for Application Approvals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_create_paths_along_application_status.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_create_paths_along_application_status.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 90652cca791473684c2cc9fce10540c11a0b36606febcc2ba11977cb28cafeea
description: Keep reviewers focused and on task by creating a path for application approvals in Public Sector.
products:
  - Public Sector
release: "264"
---
# Create a Path for Application Approvals

Keep reviewers focused and on task by creating a path for application approvals in Public Sector.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d101778e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d101778e60 ">To create a path:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d101778e60 ">Modify All Data OR Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d101778e60 ">To add a path to a Lightning page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d101778e60 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

A path provides a visual representation of a business process. Create a path based on application statuses and add it to application record pages so that reviewers can see the current stage of the approval process and mark an application status as complete.

1. From Setup, in the Quick Find box, enter Path Settings, and then select **Path Settings**.
2. If necessary, click **Enable**.
3. Click **New Path**.
4. Specify the path details.
    1. For Path Name, enter a unique name, and then press Tab to automatically populate the API reference name. For example, enter Salon Establishment License.
    2. For Object, select the object that the path is based on. For example, select **Business License Application**.
    3. Select a record type.
    4. For Picklist, select **Application Status**.
5. Click **Next**.
6. Select the fields and enter guidance to show for each step of the process.
    
    ![Select fields and text to show in a path step.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/psc_path_setup.png)
7. Click **Next**.
8. Activate the path, and then click **Finish**.
    
    Now, add the path to business license application record pages.
9. From Setup, in the Quick Find box, enter Lightning, and then select **Lightning App Builder**.
10. Select your business license application record page layout, and then click **Edit**.
11. Drag the **Path** component to the page canvas just below the highlights panel.
12. Save and activate the page.
    
    ![Select fields and text to show in a path step.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/psc_path_final.png)
13. Optionally, configure paths for the Individual Application, Regulatory Code Violation, and Public Complaint objects.

#### See Also

- [Guide Users with Path](https://help.salesforce.com/s/articleView?id=sales.path_overview.htm&type=5&language=en_US)