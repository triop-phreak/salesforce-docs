---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ad6d0d5259e55873d7fe8302e151e65958b53f6ed38c8a0cf8c9322ce7a5f037
title: Data Graph Data Structures
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_data_graph_data_structures.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_data_graph_data_structures.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dc147b389a0ac35bf396a0f446c2c9d535c2b0d39400a48c59073162ab706c82
description: In Data 360, a data graph is built within a data space and starts from one primary data model object (DMO), which is the foundation of the graph. You can add data from DMOs related to the primary DMO (related objects) and from related calculated insights, as long as the calculated insight is based on a DMO that's also in the data graph. Pick the relationship that matches how your records connect, and each related object joins your data graph the way you intend.
products:
  - Data 360
release: "264"
---
# Data Graph Data Structures

In Data 360, a data graph is built within a data space and starts from one primary data model object (DMO), which is the foundation of the graph. You can add data from DMOs related to the primary DMO (related objects) and from related calculated insights, as long as the calculated insight is based on a DMO that's also in the data graph. Pick the relationship that matches how your records connect, and each related object joins your data graph the way you intend.

A primary DMO can belong to any category except Engagement, with Profile being the most common. Related object DMOs can belong to Profile, Other, or Engagement categories. You select fields from the primary DMO and its related objects to include in the data graph.

When you create the data graph, the selected objects and fields are transformed from their original hierarchical relationships into a single, flattened, read-only data graph record. That record contains metadata such as the data space and data graph names, plus the data from the primary DMO and related objects, as a queryable JSON blob.

## Example: How a Data Graph Is Constructed

This data graph has three DMOs. The primary DMO is Unified Individual. Unified Link Individual is a related object and a child of Unified Individual. Individual, a child of Unified Link Individual, is also selected as a related object. Each DMO has one or more fields selected. Together, they define the data graph's JSON schema.

![Data Graph Construction](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_data_graph_construction.png)

After the data graph is created, that schema determines what's in the JSON. Here’s a typical result.

```
{ 
  "id__c":"4e5a4e98240a46ec891a6425429318bd",
  "name__c":"Evrim",
  "age__c":30.000000000000000000,
  "ContactPointEmail__dlm":[
    {
      "id__c":"aaaa4e98240a46ec891a6425429318ba",
      "emailid__c":"evrim@example.com"
    },{
      "id__c":"bbb4e98240a46ec891a6425429318bb",
      "emailid__c":"evrim.doctorow@example.com"
    }
  ],
  "orders__dlm":[{
      "order_id__c":1,
      "order_date__c":"01-01-2023",
      "order_price__c":1500.000000000000000000,
      "items__dlm":[
        {
          "item_id__c":2.000000000000000000,
          "item_name__c":"Mobile S20",
          "item_price__c":900.000000000000000000
        },{
          "item_id__c":3.000000000000000000,
          "item_name__c":"Mobile Samsung",
          "item_price__c":600.000000000000000000
        }
      ]
    }
  ]}
```

#### See Also

- [Data 360 Limits and Guidelines](https://help.salesforce.com/s/articleView?id=data.c360_a_limits_and_guidelines.htm&release=264.0.0&type=5 "Guidelines define best practice recommendations to optimize your adoption of Data 360 for best performance. Limits are boundaries beyond which features are unavailable, performance is throttled, or usage billing charges are applied. Since Data 360 is built to scale, some limits can be adjusted to meet your business needs. Work with your account executive to find a solution that meets your goals.")