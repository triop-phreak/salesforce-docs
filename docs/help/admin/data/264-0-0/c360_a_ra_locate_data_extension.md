---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1780ab9eb9b38d82031870e4f2671b2dcad83749f3f45c5f27ab9b6a65c88959
title: Locate the Data Extension in Marketing Cloud Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_ra_locate_data_extension.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_ra_locate_data_extension.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 13c3b5c68497eca4bd1514e3c9466239dd44ce3feb4e364ebd1f653103954a45
description: After it’s activated, a data extension is added to the Marketing Cloud Engagement business unit identified in activation.
products:
  - Data 360
release: "264"
---
# Locate the Data Extension in Marketing Cloud Engagement

After it’s activated, a data extension is added to the Marketing Cloud Engagement business unit identified in activation.

Here’s the data extension based on this activation use case.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:11.439842209072976%">
          <col style="width:15.779092702169626%">
          <col style="width:21.893491124260358%">
          <col style="width:9.861932938856015%">
          <col style="width:41.02564102564102%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d100167e32">SubscriberKey</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d100167e34">Id</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d100167e36">EmailAddress</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d100167e38">FirstName</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d100167e40">RA_PolicyInformation_02</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="SubscriberKey" class="slds-cell-wrap" style="vertical-align:top;" headers="d100167e32 ">Raul_J_123</td>
            <td data-label="Id" class="slds-cell-wrap" style="vertical-align:top;" headers="d100167e34 ">Raul_J_123</td>
            <td data-label="EmailAddress" class="slds-cell-wrap" style="vertical-align:top;" headers="d100167e36 ">Raul.J@example-email.com</td>
            <td data-label="FirstName" class="slds-cell-wrap" style="vertical-align:top;" headers="d100167e38 ">Raul</td>
            <td data-label="RA_PolicyInformation_02" class="slds-cell-wrap" style="vertical-align:top;" headers="d100167e40 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-json">[
  {
    "policy_number": 1234,
    "starting_date": "2021-11-15T00:00:00.000Z",
    "product_type": "Auto",
    "RA_PolicyProducts": [
      {
        "product_type_1": "Auto",
        "productId": "A123",
        "RA_Account02": [
          {
            "membername": "Raul",
          },
          {
            "membername": "Jennifer"
          }
        ]
      }
    ]
  }
]
</code></pre>
            </td>
          </tr>
        </tbody>
      </table>

The first three columns are required based on the activation type (email). The FirstName column is the selected direct attribute. The last column contains the related attributes formatted as a JSON code block in one data extension field. The column name, RA\_Policies\_02, is named after the API name of the related attribute’s main DMO.

- Policy Number
- Starting Date
- Product Type
- Product Type 1
- Product Id
- Member Name

The first three attributes are shown first in the JSON code block.

```json
[
{
"policy_number": 1234,
"starting_date": "2021-11-15T00:00:00.000Z",
"product_type": "Auto",
```

The next attributes come from the RA\_PolicyProducts data model object.

```json
    "RA_PolicyProducts": [
      {
        "product_type_1": "Auto",
        "productId": "A123",
```

The final code shows data from the RA\_Account02 data model object. In this example, the customer has two members, Raul and Jennifer.

```json

        "RA_Account02": [
          {
            "membername": "Raul"
          },
          {
            "membername": "Jennifer"
          }
        ]
      }
    ]
  }
]
```

#### See Also

- [_Salesforce Help_: Salesforce Data Extensions in Marketing Cloud Connect](https://help.salesforce.com/s/articleView?id=mktg.mc_co_salesforce_data_extensions.htm&type=5&language=en_US)