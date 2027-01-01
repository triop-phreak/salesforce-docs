---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4ce51cf691338abecc92ce6a76cbfcb20f2edfcad1731263f1e652e6d54b1d24
title: edgemart Parameters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_edgemart_transformation_operation.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_edgemart_transformation_operation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 859d7dd9ab6bb6b1beea8604eddc31aa225bff1ab11d5d5e012c7b2c9ed68437
description: When you define an edgemart transformation, you set the action attribute to edgemart and specify the parameters.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# edgemart Parameters

When you define an edgemart transformation, you set the action attribute to `edgemart` and specify the parameters.

The following table describes the input parameter:

  
| Parameter | Required? | Value |
| --- | --- | --- |
| alias | Yes | API name of the dataset from which you want to extract data. To determine the API name of a dataset, edit the dataset and view the system name. |

#### See Also

- [edgemart Transformation](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_edgemart_transformation.htm&release=264.0.0&type=5 "The edgemart Transformation gives the dataflow access to an existing, registered dataset, which can contain Salesforce data, external data, or a combination of the two. Use this transformation to reference a dataset so that its data can be used in subsequent transformations in the dataflow. You can use this transformation and the augment transformation together to join an existing dataset with a new dataset.")