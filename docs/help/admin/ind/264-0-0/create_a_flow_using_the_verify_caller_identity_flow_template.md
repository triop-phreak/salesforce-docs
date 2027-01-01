---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a9258e2d077bdc2544e7ec04259fb202437987cf1065047a4188391e5fececb5
title: Create a Flow Using the Verify Caller Identity Flow Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/create_a_flow_using_the_verify_caller_identity_flow_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.create_a_flow_using_the_verify_caller_identity_flow_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a18c2089b02854e6a58765fb24d7a613493053ca136a78b58473b4cccaf29d3b
description: To use your custom identity verification process configuration, use the Verify Caller Identity flow template to create a flow and specify the Identity Verification Process Definition record name as the value of the IdVerfProcessDefinition constant.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create a Flow Using the Verify Caller Identity Flow Template

To use your custom identity verification process configuration, use the Verify Caller Identity flow template to create a flow and specify the Identity Verification Process Definition record name as the value of the `IdVerfProcessDefinition` constant.

1. In the Identity Verification admin setup assistant, click **Create Flow**.
2. Click **New Flow**.
3. In the New Flow window, on the All + Templates tab, select **Verify Caller Identity** and click **Create**.
4. Click **Save**.
5. Enter the flow label and API name, and save the flow.
6. In Resources, edit IdVerfProcessDefinition and enter the relevant Identity Verification Process Definition record name as the value.
    
    ![image of the identity verification process definition constant in the resources section](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-identity_verification-264-0-0-production-enus/d0e2b592-5026-4450-920e-b9ceeb7a8b39/identity_verification/images/identity_verification/id_verf_proc_def_const.png)
    
    ![image of the identity verification process definition constant being edited](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-identity_verification-264-0-0-production-enus/d0e2b592-5026-4450-920e-b9ceeb7a8b39/identity_verification/images/identity_verification/id_proc_def_constant_value.png)
7. Click **Done**.
8. Save and activate the flow.