---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 45befd27a31802287188d90e4414f78be7b4370b6a748add1032f0e85ae91d61
title: Set Values in a List by Using Conditions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_loop_block_example_add_value_to_list_items_conditions_std.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_loop_block_example_add_value_to_list_items_conditions_std.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 79c52e5acead947c99a90e04615170aacd2e5f25f599e9698a1777daaeb26dd8
description: In this example, an Integration Procedure adds a dynamic value to each item in a list using conditions. Although dynamic in the list, the values are hard-coded in the Integration Procedure. Use this approach if you have a specific set of possible values.
products:
  - Omnistudio
release: "264"
---
# Set Values in a List by Using Conditions

In this example, an Integration Procedure adds a dynamic value to each item in a list using conditions. Although dynamic in the list, the values are hard-coded in the Integration Procedure. Use this approach if you have a specific set of possible values.

Here's some sample input, with `uservalue` values initially set to `null`. The `uservalue` nodes don't have to be included in the input, but it's easier to compare input to output if they are.

```
{
  "Labels": {
    "OfferType": "Remediation",
    "BillingCycle": "Immediate"
  },
  "productAttributes": {
    "records": [
      {
        "record": {
          "uservalue": null,
          "label": "BillingCycle"
        }
      },
      {
        "record": {
          "uservalue": null,
          "label": "OfferType"
        }
      }
    ]
  }
}
```

The Integration procedure contains a Loop Block that iterates over the elements in `productAttributes:records`. In the Loop Block are two Set Values components. Each one uses a Response JSON Node to set `uservalue` to a value it retrieves from the list of `Labels`, and each one uses an Execution Conditional Formula to execute only on a particular `label` in the record.

The output is similar to this example, with `uservalue` values set according to the `label` value in each list item.

```
{
  "Labels": {
    "OfferType": "Remediation",
    "BillingCycle": "Immediate"
  },
  "productAttributes": {
    "records": [
      {
        "record": {
          "uservalue": "Immediate",
          "label": "BillingCycle"
        }
      },
      {
        "record": {
          "uservalue": "Remediation",
          "label": "OfferType"
        }
      }
    ]
  }
}
```

Here's a list of the components and their configurations.

- A Loop Block named `LoopBlock1`, configured with these settings:
    - Loop List: `productAttributes:records`
    - Additional Loop Output:
        - Key: `productAttributes`
        - Value: `%productAttributes%`
- A Set Values component within `LoopBlock1`, named `IfOfferType`, configured with these settings:
    - Element Name: `IfOfferType`
    - Element Value Map:
        - Element Name: `LabelValue`
        - Value: `=%Labels:OfferType%`
    - Response JSON Path: `LabelValue`
    - Response JSON Node: `productAttributes:records:record:uservalue`
    - Execution Conditional Formula: `productAttributes:records:record:label == "OfferType"`
- Another Set Values component within `LoopBlock1`, named `IfBillingCycle`, configured with these settings:
    - Element Name: `IfBillingCycle`
    - Element Value Map:
        - Element Name: `LabelValue2`
        - Value: `=%Labels:BillingCycle%`
    - Response JSON Path: `LabelValue2`
    - Response JSON Node: `productAttributes:records:record:uservalue`
    - Execution Conditional Formula: `productAttributes:records:record:label == "BillingCycle"`
- A Set Values component after the Loop Block, named `AssembleOutput`, configured with these settings:
    - Element Name: `AssembleOutput`
    - Element Value Map:
        - Element Name: `productAttributes:records`
        - Value: `%LoopBlock1:productAttributes:records%`
    - Element Value Map:
        - Element Name: `Labels`
        - Value: `%Labels%`
- A Response Action, named `ResponseAction1`, configured with this setting:
    - Send JSON Path: `AssembleOutput`