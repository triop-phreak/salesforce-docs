---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e7e9fa4aac105f1309bb40a55668255ac68e6b4a5ecfb9f74013ca56c8d96419
title: Define the Link Between Identity Verification Process Configuration and Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_define_the_link_between_identity_verification_process_configuration_and_flow_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_define_the_link_between_identity_verification_process_configuration_and_flow_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3325abeae42689f681da67b649790cb54c2faacf82d88c2f6b831b201b04ab5a
description: The Identity Verification Process Definition object links the identity verification process configuration to the identity verification flow. It also defines the layout of the search screen. To pass the configuration information to the flow, create a process definition record.
products:
  - Insurance
release: "264"
---
# Define the Link Between Identity Verification Process Configuration and Flow

The Identity Verification Process Definition object links the identity verification process configuration to the identity verification flow. It also defines the layout of the search screen. To pass the configuration information to the flow, create a process definition record.

Based on your business requirements, you can create multiple process definition records.

1. From Setup, in the Quick Find box, enter `Identity Verification` Settings, and select **Identity Verification Settings**.
2. Expand Set Up Identity Verification and click **Create Process Definition**.
3. Click **New Identity Verification Process Definition**.
4. Enter a label and name for the record.
    
    The Name field stores the unique name of the record used by the API and managed packages. The name must begin with a letter and use only alphanumeric characters and underscores. It can’t end with an underscore or have two consecutive underscores.
5. Select **Tab** as the search layout type, and save the record.
    
    The Stack layout type is reserved for future use.