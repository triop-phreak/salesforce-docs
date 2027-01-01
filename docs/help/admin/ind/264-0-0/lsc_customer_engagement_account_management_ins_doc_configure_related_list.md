---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7a93fc47b1aaa1ef1da0a0ca7ca727c54fa44408b671ed612aa8c4051f2eb38b
title: Configure HCP and HCO Related Lists
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_customer_engagement_account_management_ins_doc_configure_related_list.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_account_management_ins_doc_configure_related_list.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ad0203cc45ef28ed3ef431ad4751e37fef5be1a1d7db31dd62de40f8431d39f1
description: To go to related Institution Doctor accounts from an HCP or HCO, create related lists on the Account and Healthcare Provider pages.
products:
  - Life Sciences
release: "264"
---
# Configure HCP and HCO Related Lists

To go to related Institution Doctor accounts from an HCP or HCO, create related lists on the Account and Healthcare Provider pages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d68642e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d68642e68 ">To configure HCP and HCP related lists:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d68642e68 ">Life Science Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. Create a field set in the Healthcare Provider object to define the fields shown in the related list.
    1. From Setup, go to Object Manager, and find and select **Healthcare Provider**.
    2. Click **Field Sets**, and then click **New**. Enter a name and description for the field set.
        
        For example, Ins\_Doc\_related\_list.
    3. Save your changes.
    4. Drag the fields to show in the related list and drop them to the **In the Field Set** list.
    5. Save your changes.
2. Add a related list to the Account page to show the list of Institution Doctor accounts for an HCO.
    1. From Setup, go to Object Manager, and find and select **Account**.
    2. Click **Lightning Record Pages**.
    3. Select a page layout.
    4. Click **Edit**.
    5. Drag the **Related List - Life Sciences** component on to the record page.
    6. Set component properties.
        
        - For Object API Name, enter HealthcareProvider.
        - Enter a field set API name. For example, Ins\_Doc\_related\_list.
        - Enter a label API name. For example, Institution Doctor HCPs.
        - For Icon, enter custom:custom15.
        - For Where Clause, enter \`ParentOrganizationAccountId='{recordId}' and RecordType.Name = '<InsDocRecordType>'\`.
            
            Replace <InsDocRecordType> with the Institution Doctor record type that you’ve configured in the admin console.
        - For Relationship Field API Name, enter ParentOrganizationAccountId.
    7. Save your changes.
3. Add a related list to the Healthcare Provider page to show the list of Institution Doctor accounts associated with an HCP.
    1. From Setup, go to Object Manager, and find and select **Healthcare Provider**.
    2. Click **Lightning Record Pages**.
    3. Select a page layout.
    4. Click **Edit**.
    5. Drag the **Related List - Life Sciences** component on to the record page.
    6. Set component properties.
        
        - For Object API Name, enter HealthcareProvider.
        - Enter a field set API name. For example, Ins\_Doc\_related\_list.
        - Enter a label API name. For example, Institution Doctor HCPs.
        - For Icon, enter custom:custom15.
        - For Where Clause, enter \`ParentOrganizationAccountId='{recordId}' and RecordType.Name = '<InsDocRecordType>'\`.
            
            Replace <InsDocRecordType> with the Institution Doctor record type you’ve configured in admin console. See Configure Institution Doctor Record Types.
        - For Relationship Field API Name, enter ParentOrganizationAccountId.
    7. Save your changes.