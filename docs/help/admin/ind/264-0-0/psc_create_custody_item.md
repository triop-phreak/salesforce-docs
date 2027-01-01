---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a5e48fbe61178dfd8e93d3055c6d6035e8efab3f802a1f47019f8ab3844b7b8f
title: Create a Custody Item
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_create_custody_item.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_create_custody_item.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 66004d148314a24174270b3a4101540d05bbc14d1ab514c5797e923bb0592b3f
description: Create a custody item to track physical or digital evidence in a case or case proceeding.
products:
  - Public Sector
release: "264"
---
# Create a Custody Item

Create a custody item to track physical or digital evidence in a case or case proceeding.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d125735e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d125735e60 ">To create custody item records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d125735e60 ">Evidence Management</td>

          </tr>
        </tbody>
      </table>

## Create a Custody Item By Using Guided Flow

Use the guided flow in the Custody Items tab of the Casework Overview to add a custody item to a case. Additionally, you can add the chain of custody and any related regulatory code violations with the custody item.

1. In the Public Sector: Investigative Case Management app, click the app navigation menu, and select **Cases**.
2. Select a case.
3. Click the **Custody Items** tab, and click **Add**.
4. Specify custody item details, such as a descriptive name, category.
5. To add attachments, such as photos regarding the evidence, upload the file.
6. Click **Next**.
7. To add custodian details for the custody item, click **New custody chain entry**.
8. Specify the custodian details, and save your changes.
    
    You can add more custodians.
9. Click **Next**.
10. Select the relevant regulatory code violations to add to the custody item.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)
    
    Note Only the regulatory code violations that are linked to the case in question are available for selection.
11. Click **Next** and confirm the creation of the custody item.
12. To view the newly created custody item, on the Custody Items tab, click **Refresh**.

## Create a Custody Item Manually

Create a custody item and then create a custody item relation to connect the custody item to a case or a case proceeding.

Before you create a custody item relation, make sure that you have a case or a case proceeding. See [Create a Case Proceeding](https://help.salesforce.com/s/articleView?id=ind.psc_create_case_proceeding.htm&type=5&language=en_US)

1. From the App Launcher, find and select **Custody Items**.
2. Click **New**.
3. Specify these details.
    1. Enter a descriptive name.
        
        For example, enter DNA sample.
    2. Enter a collection date.
    3. Enter an external identifier.
        
        For example, enter a code that aligns with an external record keeping system.
    4. Select a category. For example, select **Physical**.
    5. Select a status. For example, select **New**.
    6. If necessary, add a description.
4. Save your work.
    
    On the custody item record, you can add attachments, such as photos, or create an interaction summary to record correspondence regarding the evidence.
5. Create a custody item relation
    1. From the App Launcher, find and select **Custody Item Relations**.
    2. Click **New**.
    3. For Context, select Case or Case Proceeding, and then search for and select a case or case proceeding record.
    4. Search for and select a custody item.
    5. Select a status. For example, select Qualified.
    6. If necessary, add a description.

You can now add a related regulatory code violation to this custody item, and also specify the custodian details. See [Create a Custody Item Regulatory Code Violation](https://help.salesforce.com/s/articleView?id=ind.psc_create_custody_item_regulatory_code_violation.htm&type=5&language=en_US) and [Create a Custody Chain Entry](https://help.salesforce.com/s/articleView?id=ind.psc_create_custody_chain_entry.htm&type=5&language=en_US).