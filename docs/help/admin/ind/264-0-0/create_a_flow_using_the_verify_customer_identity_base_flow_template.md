---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 08ca299632c476e0d47da15d863acada3a83e52d173fb7a7f921104cecab14f9
title: Create a Flow Using the Verify Customer Identity Base V2 Flow Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/create_a_flow_using_the_verify_customer_identity_base_flow_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.create_a_flow_using_the_verify_customer_identity_base_flow_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e590521fb54e3a145b65cdf5e38c585d2fa7fae9f02c617022a2a8912a1bb271
description: Use the Verify Customer Identity Base V2 flow template if you need the flexibility to launch the identity verification flow from the utility bar or from a Lightning record page.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create a Flow Using the Verify Customer Identity Base V2 Flow Template

Use the Verify Customer Identity Base V2 flow template if you need the flexibility to launch the identity verification flow from the utility bar or from a Lightning record page.

When an engagement is initiated via OpenCTI or voice call, an engagement interaction or a voice call record ID is passed into the identity verification flow. In this case, a CSR or CCA accesses the flow from the corresponding record page. However, if no record ID is passed, ensure that a CSR or CCA can access the flow from the utility bar by creating a flow using the Verify Customer Identity Base V2 flow template. Then, add the flow either to an engagement interaction or voice call record page or to the utility bar of a Lightning app.

1. In Identity Verification Settings, click **Create Flow**.
2. Click **New Flow**.
3. In the New Flow window, on the All + Templates tab, select **Verify Customer Identity Base V2** and click **Create**.
4. Click **Save**.
5. Enter the flow label and API name, and save the flow.
6. In Resources, edit **IdVerfProcessDefinition** and enter the relevant Identity Verification Process Definition record name as the value.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-identity_verification-264-0-0-production-enus/d0e2b592-5026-4450-920e-b9ceeb7a8b39/images/icon_note.png)
    
    Note If no record ID is passed into the flow, the value of IdVerfProcessDefinition is used to build verification context for the referenced subflow called Verify Customer Identity Simple.
7. In Flow Builder, select the **Verify Customer Identity** element and click **Delete Element**. Use your own version of the Verify Customer Identity V2 flow instead.
8. Click ![image of the add element icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-identity_verification-264-0-0-production-enus/d0e2b592-5026-4450-920e-b9ceeb7a8b39/identity_verification/images/identity_verification/add_element_icon.png) and then select **Subflow**.
9. In the Referenced Flow field, select the flow that you created using the Verify Customer Identity V2 flow template and then click **Done**.
10. Enter a label and API name for the subflow element.
11. Under Set Input Values, include RecordId using the toggle, and then click **Done**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-identity_verification-264-0-0-production-enus/d0e2b592-5026-4450-920e-b9ceeb7a8b39/images/icon_note.png)
    
    Note Make sure that IdVerfProcessDefinition and IdVerfProcessDetail values in the referenced flow are correctly set to the process definition and process detail records.
12. Save and activate the flow.