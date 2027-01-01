---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 04b797bb3e2f67e257543a06ef7278ef9b1cf3337d9fcde1b328431e086f6777
title: Create a Basic Omnistudio Data Mapper Extract Example (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_create_a_basic_dataraptor_extract_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_basic_dataraptor_extract_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b320621859223d66298b7fa41aeec043dfffd878cfb2f5e50646f2240626266c
description: For the managed package runtime, a Data Mapper extract accepts an account ID parameter and returns the account name.
products:
  - Omnistudio
release: "264"
---
# Create a Basic Omnistudio Data Mapper Extract Example (Managed Package)

For the managed package runtime, a Data Mapper extract accepts an account ID parameter and returns the account name.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

[Download a data pack of this example](https://volt.my.salesforce.com/sfc/p/o0000000IKm8/a/3m0000005uJd/lurxinEvsinaQOjAOn_m2tQDRnaRxZA3tQKC_Yr7EJs) for Omnistudio for Managed Packages.

1. On the Extract tab, click **Add Extract Step**.
2. From the list of Salesforce objects, choose **Account**.
3. Set the Extract Output Path to `Account` and the filter to `Id = InputId`.
4. On the Output tab, click **+**.
5. Set the Extract JSON Path to `Account:Name`.
6. Set the Output JSON Path to `Account:Name`.
7. Go to the Preview tab. If you see the link **Edit as Params**, click it.
8. In the Input Parameters pane, click **Add New Key/Value Pair**.
9. Set the Key to `InputId` and the Value to a valid Salesforce Account object ID (which looks like this: `0016100001OBpRi`).
10. Click **Execute**.
11. Verify that the Response pane displays a JSON structure containing the desired output. For example:
    
    ```
    {
     "Account": {
      "Name":"Smith Incorporated"
     }
    }
    ```