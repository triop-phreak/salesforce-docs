---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 97e6eeba6a4d6aed31344c8e54d5f2a7a931d5d2924dffe7fecafdd808edfdd7
title: Define the Link Between Identity Verification Process Configuration and Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/define_the_link_between_identity_verification_process_configuration_and_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.define_the_link_between_identity_verification_process_configuration_and_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 61aaf16ba98e23951c8be601d98a3073cfff5fb518d71edf926c27d37dcb9237
description: The Identity Verification Process Definition object links the identity verification process configuration to the identity verification flow. It also defines the layout of the search screen. To pass the configuration information to the flow, create a process definition record.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Define the Link Between Identity Verification Process Configuration and Flow

The Identity Verification Process Definition object links the identity verification process configuration to the identity verification flow. It also defines the layout of the search screen. To pass the configuration information to the flow, create a process definition record.

Based on your business requirements, you can create multiple process definition records.

1. From Setup, in the Quick Find box, enter Identity Verification Settings, and select **Identity Verification Settings**.
2. Expand **Set Up Identity Verification** and click **Create Process Definition**.
3. Click **New Identity Verification Process Definition**.
4. Enter a label and name for the record.
    
    The Name field stores the unique name of the record used by the API and managed packages. The name must begin with a letter and use only alphanumeric characters and underscores. It can’t end with an underscore or have two consecutive underscores.
5. Select **Tab** as the search layout type, and save the record.
    
    The Stack layout type is reserved for future use.