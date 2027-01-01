---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: afcdfa3ab820a1acc98f3bbbf8816136daa919d26b574e2c68df0819845b1bfc
title: Configure Sample Inventory Validation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_visit_management_config_sample_inventory_validation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_config_sample_inventory_validation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 23c925466a572ec2d1307b1de30377753465efddda94ed398df55050f4c327ad
description: Configure inventory validation to check if sales reps have sufficient physical stock when recording samples.
products:
  - Life Sciences
release: "264"
---
# Configure Sample Inventory Validation

Configure inventory validation to check if sales reps have sufficient physical stock when recording samples.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d53513e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d53513e69 ">Modify objects, page layouts, and Lightning record pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53513e69 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d53513e69 ">Access the Admin Console to manage trigger handlers and generate the metadata
              cache:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53513e69 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

Verify that you configured the sample disbursement feature. See [Configure Sample Disbursement](https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_configsample_disbursement.htm&release=264.0.0&type=5 "Configure sample disbursement so field reps can record physical samples provided to health care professionals during visits.").

When you turn on sample inventory validation, Salesforce performs two types of checks. First, it checks whether the sales rep has enough remaining inventory to cover the samples recorded in the visit. Second, if you populate the **Max Disbursement Limit Quantity** field on a Territory Product Quantity Allocation record of type **Drop**, Salesforce checks whether the samples exceed the maximum limit per visit.

If the same product appears on a parent visit and one or more child visits (for example, when sales reps add multiple attendees), Salesforce aggregates the quantities across all visits.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note

- For a sample that requires a signature, Salesforce validates the sample when the field rep clicks **Get Signature**. On the desktop site, where signatures can't be captured, Salesforce validates the sample when the field rep clicks **Document Id**.
- If a signature isn't required, Salesforce validates the sample when the field rep clicks **Submit**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Changes to sample inventory validation settings take effect immediately on the desktop site. To pick up the new settings in the Salesforce mobile app, instruct field reps to sync the app.

1. From the App Launcher, find and select **Life Sciences Commercial**, and then select **Admin Console**. Select **Visit Administration**, select **Visit Settings**, and then select **Samples and Items Settings**.
2. Select **Validate sample inventory**.
    
    This setting is off by default.
3. For **Sample Inventory Validation Mode**, select **Error** or **Warning**.
    
    - Select **Error** to prevent recording drops that exceed inventory.
    - Select **Warning** to alert reps, but they can still proceed.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note If you don't select a mode, the setting shows as **None** but acts as **Error**.
4. Save your changes.
    
    Sample inventory validation settings follow a User > Profile > Org precedence. A user-level setting overrides a profile-level setting, which overrides the org-level setting.