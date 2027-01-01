---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7817035c71c4f9aff979f46bddc99e938ab23cc523f2ecf2d7dff9e8d1325fa1
title: Create a Right to Be Forgotten Policy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/rtbf_policies.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.rtbf_policies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e2a7bdb8f6199c5be83be36f10ce1d3c18a17a2ce54f9da0fca1f76be1665e84
description: For data subjects who want their data to be erased, create Right to Be Forgotten policies to run on individual customer records. Create policies that capture the objects that you want to be deleted, then manually run the policy on a specific record at any time. Right to Be Forgotten policies are created at the object level to ensure all customer data is removed.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Create a Right to Be Forgotten Policy

For data subjects who want their data to be erased, create Right to Be Forgotten policies to run on individual customer records. Create policies that capture the objects that you want to be deleted, then manually run the policy on a specific record at any time. Right to Be Forgotten policies are created at the object level to ensure all customer data is removed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4712e27">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4712e27 ">To create and use Right to Be Forgotten policies:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4712e27 ">ModifyAllData and PrivacyCenter</td>
          </tr>
        </tbody>
      </table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

To create a Right to Be Forgotten Policy:

1. From the Privacy Center dashboard, under Right to Be Forgotten Policies, click **View All**.
2. Next to Right to Be Forgotten (RTBF) Policies, click **New**.
3. Enter a name for your policy. The name must be alphanumeric, with no spaces or special characters. Then click **Save & Edit**.
4. Optionally, enter a description for your policy, and save. If you plan to create multiple policies, we recommend that you add a description.
5. Under Objects & Fields, choose a parent object to run the policy on. Select only one parent object for each policy. Switch the object in the policy to Active, and save. If you no longer want the object’s data to be captured by the policy, switch the object to Inactive.
    
    ![Add parent object to RTBF policy](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-data_protection_and_privacy-264-0-0-production-enus/c4d0002c-0360-4ae7-9bcd-cb52133a029e/data_protection_and_privacy/images/RTBF_parent_object.png)
    
    Under Action on Data in Org, the Delete option is automatically selected. More options become available with the Fall ’21 release.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-data_protection_and_privacy-264-0-0-production-enus/c4d0002c-0360-4ae7-9bcd-cb52133a029e/images/icon_note.png)
    
    Note All activated objects are marked as Active in the object list.
6. After you add and save the parent object to the policy, you have the option to add related child objects. To see a list of child objects, click the down arrow next to the parent object’s name. Switch the child objects you want to add to the policy to Active, and save.
    
    ![Add child object to RTBF policy](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-data_protection_and_privacy-264-0-0-production-enus/c4d0002c-0360-4ae7-9bcd-cb52133a029e/data_protection_and_privacy/images/RTBF_child_object.png)
7. Click **Activate**. You can deactivate your policy at any time, for example, if you want to save your work but don’t want the policy to be used.