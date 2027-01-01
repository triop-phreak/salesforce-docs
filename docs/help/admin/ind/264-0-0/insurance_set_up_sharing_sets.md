---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 32795f8b28eb11b2dfab48017740b66927cebd955914a78fce4164a793c489bd
title: Set Up Sharing Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_set_up_sharing_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_set_up_sharing_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 33bc352d20d0a53503ecdf337db3832fbb835d03cfc2aabffbb2899e3e91d5b1
description: Create a sharing set to give your Insurance Client Portal users access to the records that are relevant for using the insurance service processes. A sharing set grants portal users access to a record associated with an account or contact that matches the user's account or contact. Grant access to records through access mapping, which defines access for each object in the sharing set.
products:
  - Insurance
release: "264"
---
# Set Up Sharing Sets

Create a sharing set to give your Insurance Client Portal users access to the records that are relevant for using the insurance service processes. A sharing set grants portal users access to a record associated with an account or contact that matches the user's account or contact. Grant access to records through access mapping, which defines access for each object in the sharing set.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>REQUIRED EDITIONS</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and <strong class="uicontrol">Unlimited</strong> editions where Financial Services Cloud license is enabled with FSC Insurance add-on.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;">
              <strong>USER PERMISSIONS NEEDED</strong>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">To create or update sharing sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Digital Experiences, and then select **Settings**.
2. In the Sharing Sets related list, click **New**.
3. Enter a label for the sharing set.
4. In the Select Profiles section, select your cloned community user profile, and click **Add**.
5. Under Select Objects, select **Case**, **Insurance Policy**, and **Service Catalog Request**, and then click **Add**.
6. In the Configured Access section, next to each object, click **Set Up** and configure access for the objects as shown in this table.
    
      
    | Object | ACCESS DETERMINED BY | Access Level |
    | --- | --- | --- |
    | Case | User:Account = Case:Owner.Account | Read/Write |
    | Insurance Policy | User:Account = Insurance Policy:NameInsured | Read Only |
    | Service Catalog Request | User:Account = Service Catalog Request:Case.Account | Read Only |
7. Save your changes.