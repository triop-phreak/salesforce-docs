---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e034af6e4355edcf8f5561b7f746e001ef62ccaf8ef77c77c473dd65234cb907
title: CPQSubmitFlowImplementation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_cpqsubmitflowimplementation_658560.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_cpqsubmitflowimplementation_658560.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3b7592dd344899b497672b9c6b723a977e2623889196c1d50c65df683e2771fb
description: CPQSubmitFlowImplementation creates a quote, order, or asset based on the input object ID and action. CPQSubmitFlow executes a CPQSubmit action, which relies on the implementation defined for the ObjectCopierInterfaceObjectCopierInterface to copy and create the new objects.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# CPQSubmitFlowImplementation

CPQSubmitFlowImplementation creates a quote, order, or asset based on the input object ID and action. CPQSubmitFlow executes a CPQSubmit action, which relies on the implementation defined for the ObjectCopierInterfaceObjectCopierInterface to copy and create the new objects.

**Interface**

VlocityOpenInterface

**Triggered When**

Add a CPQ Submit setting to the CPQ Configuration Setup custom setting.

1. From Setup, in the **Quick Find** box, enter Custom Settings.
2. Click **Custom Settings**.
3. Scroll to the CPQ Configuration Setup setting. Click **Manage**.
4. Click **New**.
    
    The **CPQ Configuration Setup Edit** page opens.
5. Enter the following information:
    
    - **Name** is CPQ Submit.
    - **Setup Value** is Flow.
6. Click **Save**.