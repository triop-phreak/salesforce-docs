---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5df4a153855058b870d4672ae2619b388bff1532361ff77d0a161bc5724006da
title: Configure Record Sharing and Sharing Rules for Usage Selling
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_usageselling_record_sharing_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_usageselling_record_sharing_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c857ef19e1aba7bfd718e92b5642e454fc88e8bb39ab75b2c396936b6e1444e0
description: For users to access the data created by usage designers or catalog admins, Setup record sharing for all usage-related objects. This configuration is crucial for the seamless execution of usage selling processes within Salesforce.
products:
  - Revenue Cloud
release: "264"
---
# Configure Record Sharing and Sharing Rules for Usage Selling

For users to access the data created by usage designers or catalog admins, Setup record sharing for all usage-related objects. This configuration is crucial for the seamless execution of usage selling processes within Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license or the Revenue Cloud Billing license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d128143e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d128143e72 ">To create and edit sharing settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d128143e72 ">
              <p style="margin-bottom:0;">Manage Sharing</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Security, and then select **Sharing Settings**.
2. Click **Edit**.
3. Set the organization-wide defaults for these Usage Selling objects.
    
    |  |  |
    | --- | --- |
    | Object | Organization-Wide Defaults |
    | Quote | **All Partner Users Read/Write** |
    | Opportunity | **All Partner Users Read/Write** |
    | Price Book | **Public Read Only** |
    | Price Book Rate Card | **Public Read Only** |
    | Binding Object Custom Extension | **Public Read Only** |
4. Save your changes.
5. In the Sharing Rules section, click **New** against the object’s sharing rule that you want to define a rule for.
6. Give your rule a label, a name, and, if necessary, a description.
7. Select **Guest user access, based on criteria** as the rule type.
8. Specify the field, operator, and value criteria to filter the records to be included in the sharing rule.
    
    The fields available depend on the object selected, and the value is always a string or number.
9. Specify the users that you want to provide access to the data.
10. Save your changes.