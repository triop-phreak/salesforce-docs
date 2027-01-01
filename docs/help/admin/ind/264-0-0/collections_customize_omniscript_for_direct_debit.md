---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 072dd53d88b8176ddde8e20c5c66c48b1bb4b45ccf25467c145ad3032b8fb6d5
title: Customize the Prebuilt Omniscript for Direct Debit Request
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/collections_customize_omniscript_for_direct_debit.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.collections_customize_omniscript_for_direct_debit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bc81e191c8d9b55855d50e1e96f3327860dccd6b292c21bf4f1572679c79a8c6
description: Create a new version of the prebuilt Omniscript, CollectionsRequestDirectDebitForCollectionPlans, set the submit status values for the collection plan status and actionable list member status.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Customize the Prebuilt Omniscript for Direct Debit Request

Create a new version of the prebuilt Omniscript, CollectionsRequestDirectDebitForCollectionPlans, set the submit status values for the collection plan status and actionable list member status.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=ind.collections_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products, editions, and permissions for Collections. Then learn how your product handles permissions and how to assign them.">View product and edition availability.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4973e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4973e68 ">To customize the prebuilt Omniscript:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4973e68 ">OmniStudio Admin</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **OmniScripts**.
2. Click the prebuilt OmniScript **CollectionsRequestDirectDebitForCollectionPlans**.
3. Click **New Version**.
4. Select the Set Values action, **SetDebitRequestDetails**.
5. Go to the Set Values Properties section, and click **SubmitStatus**.
6. Enter a status value, and save the changes. For example, enter **Submitted**.
    
    When a collections specialist submits a direct debit request, the collection plan status value will be updated with the value that you set here.
7. In the Set Values Properties section, and click **ActionableListMemberStatus**.
8. Enter a status value, and save the changes. For example, enter **Submitted**.
    
    When a collections specialist submits a direct debit request, the actionable list member status value will be updated with the value that you set here.
9. Click **Activate**.