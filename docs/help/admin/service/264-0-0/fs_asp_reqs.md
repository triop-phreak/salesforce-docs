---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0d7190f99fc4e228393de6fb16518c5ce5b037a0c2d1a420ffb7a562e372cd10
title: Complete Asset Service Prediction Requirements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_asp_reqs.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_asp_reqs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3a96464b552455e75c0af95327ed7b171b5bbd1e7074cbe5dc515768207cbe01
description: In the Asset Service Prediction guided setup, the "Complete Asset Service Prediction Requirements" step configures your Salesforce organization with the necessary permissions, features, and data components required to implement and use Asset Service Prediction successfully.
products:
  - Field Service
release: "264"
---
# Complete Asset Service Prediction Requirements

In the Asset Service Prediction guided setup, the "Complete Asset Service Prediction Requirements" step configures your Salesforce organization with the necessary permissions, features, and data components required to implement and use Asset Service Prediction successfully.

To begin the configuration, in Setup, go to **Asset Service Prediction**, and then click **Start**. This action triggers an automated workflow that executes each of the steps outlined below. A green checkmark next to a step indicates that it was completed successfully.

- **Assign App Framework & View Permissions and AI Accelerator Permissions**: Ensures only authorized users can manage, configure, and view the feature and its underlying components. Assigns two critical permission sets to the relevant users.
- **Enable AI Accelerator**: Activates the AI Accelerator platform feature, crucial for Asset Service Prediction's predictive analysis and machine learning.
- **Grant Data 360 Salesforce Connector Permissions**: Assigns a permission set for the AI Accelerator to read source data from Data 360, ensuring the prediction models have necessary access. The connector requires Read and View All access to specific objects to generate asset service predictions.
- **Install and Deploy Service Data Kit**: Deploys the necessary data schemas, mappings, and pre-packaged data bundles for Asset Service Prediction to ensure the correct data structure and Field Service integration dependencies.