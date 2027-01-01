---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7c1320bf555b4ad422fb92791bdb656f878de7705fe5b5fb99103f0ac3ea1ae0
title: Define the Stages in the Sales Agreement Lifecycle
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_sa_status.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_sa_status.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 55324638d2c69c73455a897b701101850a4b9b9cbed3aac83693ff733a297150
description: The Status and Status Code fields on a sales agreement record determine the stages of the sales agreement. The predefined status code values help you maintain a consistent classification to manage the standard lifecycle of sales agreements. Add stages to the lifecycle by creating statuses and mapping the new statuses to the predefined status codes. To customize the sales agreement lifecycle further, rename, reorder, and delete statuses.
products:
  - Manufacturing
release: "264"
---
# Define the Stages in the Sales Agreement Lifecycle

The Status and Status Code fields on a sales agreement record determine the stages of the sales agreement. The predefined status code values help you maintain a consistent classification to manage the standard lifecycle of sales agreements. Add stages to the lifecycle by creating statuses and mapping the new statuses to the predefined status codes. To customize the sales agreement lifecycle further, rename, reorder, and delete statuses.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d116738e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d116738e72 ">To create custom status values:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d116738e72 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Here’s how the Status and Status Code fields work together.

- The Status Code field stores predefined status categories. You can’t add custom values to this field or edit the predefined values.
- The Status field stores status values for sales agreements. You can add custom values to this field.

The predefined status code values are mapped to the predefined status values. Here are the predefined status code and status values:

- Activated
- Approved
- Cancelled
- Draft
- Expired
- Rejected
- UnderRevision

To ensure that preconfigured sales agreement processes, such as actuals calculation processes, work as expected when custom statuses are in use, Salesforce references the Status Code field—rather than the Status field.

To customize or extend your sales agreement lifecycle, create status values and map the values to the status code values. You can also edit the labels of status values and reorder them. You can delete and activate or deactivate custom status values, but not the predefined status values.

1. From the object management settings for sales agreements, go to Fields & Relationships.
2. Click **Status**.
3. To create a status value, perform these steps.
    1. In the Status Picklist Value section, click **New**.
    2. Enter a label for the status value.
    3. Enter an API name for the status value.
    4. In Status Category, select the status code to map the status value to.
    5. Save your changes.
4. To edit the label of a status value, perform these steps.
    1. Click **Edit** for the status value.
    2. Enter a label for the picklist value.
    3. Save your changes.
5. To make a status value the default for the status field, perform these steps.
    1. Click **Edit** for the status value.
    2. Select **Default**.
    3. Save your changes.
6. To reorder status values, perform these steps.
    1. Click **Reorder**.
    2. Reorder the picklist values by using the picklist controls.
    3. If needed, select **Display values alphabetically, not in the order entered**.
    4. Save your changes.
7. To delete a status value, click **Del** for the status value.
8. To deactivate or activate a status value, click **Deactivate** or **Activate** for the status value, respectively.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)

Note By default, when an approved sales agreement reaches its start date, the status of the agreement automatically changes to Activated. If you add custom status values, make sure that you reorder the status values mapped to the Activated status code appropriately. To ensure that users use the custom value to activate a sales agreement, move the custom status values after the default Activated status value.

Create a path to guide your users through the stages in your sales agreement lifecycle. Create a path for the Sales Agreement Object that’s based on the Status picklist.

You can reference the custom values in an approval process for sales agreements.

#### See Also

- [Manage the Lifecycle of a Sales Agreement](https://help.salesforce.com/s/articleView?id=ind.mfg_sa_lifecycle.htm&release=264.0.0&type=5 "Track the planned and actual values of agreement terms across the lifecycle of sales agreements—from inception to renewal.")
- [Choose How Sales Agreements Are Approved](https://help.salesforce.com/s/articleView?id=ind.sa_admin_approvalprocess_task.htm&release=264.0.0&type=5 "Key account managers can self-approve sales agreements, submit sales agreements to be approved through an approval process, or both. To prevent key account managers from self-approving sales agreements, enable Approval Process in the Sales Agreement settings in Setup.")