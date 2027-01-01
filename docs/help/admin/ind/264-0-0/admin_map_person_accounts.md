---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6ce94cb64777a65ef81e8059ead070cdf5eb928049521fe686609b1224137d84
title: Map Person Accounts in Health Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_map_person_accounts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_map_person_accounts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 302a3bcf578100f70b58975e77b38373cb79559ff399b2b48a597f6079237072
description: If you’ve installed the Health Cloud managed package and enabled person accounts, configure a default mapping record to create patients or members in Health Cloud.
products:
  - Health
release: "264"
---
# Map Person Accounts in Health Cloud

If you’ve installed the Health Cloud managed package and enabled person accounts, configure a default mapping record to create patients or members in Health Cloud.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                or Life Sciences Cloud</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Custom Metadata, and then select **Custom Metadata Types**.
2. In the list of custom metadata types, click **Manage Records** next to the Individual Record Type Mapper custom settings.
3. Click **New**.
4. Enter Person Account as the label for the mapping record.
    
    You must have at least one mapping record with this label. Health Cloud uses this mapping to create patient or member records.
5. The Individual Record Type Mapper Name field is auto-populated. Keep it as is or add a custom name.
    
    This field is for internal use only.
6. In the Account Record Type field, enter the name of a valid person account record type that you want to use in this mapping. Alternatively, you can use the same value you entered for Label, that is, Person Account.
7. If you’re using a Developer Edition org, enter the org namespace for your org (not the package namespace) in the Record Type Namespace (Account) field. Otherwise, leave this field blank.
8. Leave all other fields blank.
9. Save your work.