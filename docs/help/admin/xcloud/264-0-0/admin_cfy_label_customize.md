---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2997d99f8b5d499b015a1ed7d0dec4b3bf6007e80bf4bcb1b877000ffe3c3561
title: Customize the Fiscal Year Labels
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_cfy_label_customize.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_cfy_label_customize.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 550167166f053ef8af59e966003a7914d511a5ef547d79afc52ca6f3a21dfc23
description: "Customize the labels of your fiscal years in two ways: Naming schemes and prefix choices or fiscal year picklist customization."
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Customize the Fiscal Year Labels

Customize the labels of your fiscal years in two ways: Naming schemes and prefix choices or fiscal year picklist customization.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d49212e39">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d49212e39 ">To define or edit fiscal years:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d49212e39 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

When defining a custom fiscal year, you can choose the labeling scheme to use for your custom fiscal year. Each fiscal period type (quarter, period, and week) has a list of labeling schemes that you can select.

Fiscal Year Naming Schemes and Prefix Choices   
| Scheme | Option | Description |
| --- | --- | --- |
| **Quarter Name Scheme** | Numbered by Year | This option allows you to add the quarter number to the quarter label. The quarter label is a combination of the label for the quarter prefix and the quarter number. For example, if the quarter prefix is “Q”, the label for the third quarter Q3. By default the order of the quarter determines its number (the first quarter is labeled “1”). To customize the order, select a different value from the quarter detail drop-down list. |
|   | Customer Quarter Names | This option allows you to set the quarter label to any name. The quarter label is set to the name you select from Quarter Name . By default the order of the quarter names is the same as the picklist order. To customize the order, select a different value from the quarter detail drop-down list. |
| **Period Name Scheme** | Numbered By Year | This option allows you to set the period label based on its position in the year. The period label is a combination of the period prefix and the period number. Period numbers do not reset in each quarter. For example, if the period prefix is “P,” the label for the sixth period is P6. By default the order of the period determines its number (the first period is labeled “1”). To customize the number, select a different value from the period detail drop-down list. |
|   | Numbered By Quarter | This option allows you to set the period label based on its position in the quarter. The period label is a combination of the period prefix and the period number. Period numbers reset in each quarter. For example, if the period prefix is “P,” and the sixth period is the second period in the second quarter, its label is P2. By default the number for each period is set by their order within the quarter (the first period in a quarter is labeled “1”); customize it by selecting a different value from the period detail drop-down list. |
|   | Standard Month Names | This option allows you to set the period label to the month name of the start of the period. For example, if a period started on October 12 and ends on November 10, the period label would be October. |
|   | Custom Period Names | This option allows you to set the period label to any string. The period label is set to the string you select from Period Name . By default the order of the period names is the same as the picklist order, which you can customize by selecting a different value from the period detail drop-down list. |

Fiscal Year Picklists  
| Picklist | Description |
| --- | --- |
| Quarter Prefix | The quarter prefix picklist is a list of options for the text that prefixes the quarter number or name if your fiscal year uses the **Numbered By Year** quarter naming scheme. For example, if the fiscal quarter is called “Q4,” the “Q” is the quarter prefix. |
| Period Prefix | The period prefix picklist is a list of options for the text that prefixes the period number or name if your fiscal year uses the **Numbered By Year** period naming scheme. For example, if the fiscal quarter is called “P4,” the “P” is the period prefix. |
| Quarter Name | The quarter name picklist is a list of options for the quarter name if your fiscal year uses the **Custom Quarter Names** quarter naming scheme. For example, if you want to name your quarters for the seasons (Spring, Summer, Fall, and Winter), you could set the quarter name list to those values. |
| Period Name | The period name picklist is a list of options for the quarter name if your fiscal year uses the **Custom Period Names** quarter naming scheme. Similar to the quarter name picklist, you can choose meaningful names for the period name picklist. |

1. To customize a picklist, from Setup, click **Company Profile** | **Fiscal Year**.
2. Click **Edit** next to the appropriate picklist.

#### See Also

- [Define Your Fiscal Year](https://help.salesforce.com/s/articleView?id=xcloud.admin_about_cfy.htm&release=264.0.0&type=5 "Specify a fiscal year that fits your business needs.")