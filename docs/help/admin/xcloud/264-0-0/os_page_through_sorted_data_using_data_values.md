---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 568fc7787725018d3d88f6d996e12cc71e84c340f04f5af668f456316901caf0
title: Page Through Sorted Data Using Data Values (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_page_through_sorted_data_using_data_values.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_page_through_sorted_data_using_data_values.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: afe7feede9acbfab527b2f1abb1d629a5408e083d910ca29ab73ebfc25cb50ca
description: For the managed package runtime, if an Omnistudio Data Mapper Extract is expected to retrieve a lot of records, you can use paging to retrieve a few at a time based on field values. For example, you can page through Accounts by Id.
products:
  - Omnistudio
release: "264"
---
# Page Through Sorted Data Using Data Values (Managed Package)

For the managed package runtime, if an Omnistudio Data Mapper Extract is expected to retrieve a lot of records, you can use _paging_ to retrieve a few at a time based on field values. For example, you can page through Accounts by Id.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

To download a DataPack of this example for Omnistudio for Managed Packages, click [here](https://volt.my.salesforce.com/sfc/p/o0000000IKm8/a/3m0000005uIL/3kFA6_u4UfVkzfkNKMgVIH1Cerha2bny0ryL5R2ipfg).

Importing Omnistudio for Managed Packages data packs into Omnistudio orgs is supported, and conversion is automatic. However, importing Omnistudio data packs into Omnistudio for Managed Packages orgs isn't supported.

To set up paging based on field values:

- Use the ORDER BY setting to sort the data based on a specific field.
- Use the LIMIT setting to specify how many records to retrieve at a time.
- After retrieving each set of records, use the sort field value from the last record retrieved to retrieve the next set.

To create this Data Mapper Extract:

1. Go the Data Mapper tab and click New. The Create dialog is displayed.
2. Specify a name for the Data Mapper and configure its settings as follows:
    
    - Interface Type: Extract
    - Input Type: JSON
    - Output Type: JSON
3. Click Save. The Data Mapper Interface page is displayed.
4. On the Extract tab, specify Account as the object and `Id > lastAccountId` as the filter. Use the down arrow on the right to add Id as the ORDER BY field and a LIMIT value of 2.
    
    ![The Account object has an Extract Output Path of account and a filter of Id = lastAccountId. Order By is set to Id and Limit is set to 2.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/pagingextract.png)
5. On the Output tab, map the Id and Name fields as shown.
    
    ![The account:Id is mapped to id. The account:Name is mapped to name.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/pagingoutput.png)
6. Go to the Preview tab. If you see an **Edit as Params** link, click it.
7. In the Input Parameters pane, click Add New Key/Value Pair. Enter `lastAccountId` as the Key and `001000000000000` as the Value. Click Execute.
    
    ![Under Input Parameters, the Key is lastAccountId and the Value is 001000000000000. Under Response, the first two accounts are listed.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/pagingpreview1.png)
    
    The first page of Account records is retrieved.
8. Copy the Id value from the second record in the Response to the Value field in the Input Parameters pane, then click Execute again.
    
    ![Under Input Parameters, the Key is lastAccountId and the Value is the Id of the second account from the previous step. Under Response, the next two accounts are listed.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/pagingpreview2.png)
    
    The second page of Account records is retrieved. Repeat this step to retrieve the next page.