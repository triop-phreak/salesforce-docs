---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6427b24fdd21492857bdf80593a867e6f80acff3a0db0b35b73dcbda8983bab5
title: Create Insurance Industries Extension Permission Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_create_insurance_industries_extension_permission_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_create_insurance_industries_extension_permission_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f06b2ec263d6695ea7d501879ca686de1376f16ed1f28f483c61eb00faa991ba
description: Use anonymous Apex to create Insurance Industries Extension Permission Sets.
products:
  - Insurance
release: "264"
---
# Create Insurance Industries Extension Permission Sets

Use anonymous Apex to create Insurance Industries Extension Permission Sets.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note You can create Insurance Industries Extension Permission Sets in the Summer '21 release onward. This step isn't for orgs upgrading to the Spring '21 release.

1. Click the quick access menu (Setup gear icon), and click **Developer Console**.
2. From the Debug menu, select **Open Execute Anonymous Window**.
3. Paste the following code into the **Enter Apex Code** dialog box:
    
    ```
    Map<String, Object> inputs = new Map<String, Object>();
    Map<String, Object> output = new Map<String, Object>();
    Map<String, Object> options = new Map<String, Object>();
    vlocity_ins.VlocityInsUpgradeMethods vium = new vlocity_ins.VlocityInsUpgradeMethods();
    vium.invokeMethod('createFSCInsurancePermissionSets', inputs, output, options);
    ```
4. Click **Execute**.

You can now assign these permission sets to your users:

- Insurance Create/Update Enrollment
- Insurance Create/Update Policy
- Insurance View Enrollment
- Insurance View Policy
- Insurance Create/Update Group Census Data