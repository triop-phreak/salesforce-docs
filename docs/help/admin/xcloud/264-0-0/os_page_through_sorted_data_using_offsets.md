---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 182772dcf40642e8101c40a43f07276ba7f9daddb83a98cfc512aac0209741d9
title: Page Through Sorted Data Using Offsets (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_page_through_sorted_data_using_offsets.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_page_through_sorted_data_using_offsets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d40036947b01b5d400694505aff5f22831a5713f6215b210e8f9bed869de2833
description: For the managed package runtime, if an Omnistudio Data Mapper Extract is expected to retrieve a lot of records, you can use paging to retrieve a few at a time based on OFFSET values. For example, you can page through Contacts by last name.
products:
  - Omnistudio
release: "264"
---
# Page Through Sorted Data Using Offsets (Managed Package)

For the managed package runtime, if an Omnistudio Data Mapper Extract is expected to retrieve a lot of records, you can use _paging_ to retrieve a few at a time based on OFFSET values. For example, you can page through Contacts by last name.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

To download a data pack of this example for Omnistudio for Managed Packages, click [here](https://volt.my.salesforce.com/sfc/p/o0000000IKm8/a/3m0000005uIH/0B.V.KWPlkpxVOUkJTp25IdFnekZHmTfXw89xlQ0Cf4).

Importing Omnistudio for Managed Packages data packs into Omnistudio orgs is supported, and conversion is automatic. However, importing Omnistudio data packs into Omnistudio for Managed Packages orgs isn't supported.

To set up paging based on OFFSET values:

- Use the LIMIT setting to specify how many records to retrieve at a time.
- Use the OFFSET setting to specify a multiple of the LIMIT value.
- Optional but recommended for predictable results: use the ORDER BY setting to sort the data based on a specific field.

To create this Data Mapper Extract:

1. Go the Data Mapper tab and click New. The Create dialog is displayed.
2. Specify a name for the Data Mapper and configure its settings as follows:
    
    - Interface Type: Extract
    - Input Type: JSON
    - Output Type: JSON
3. Click Save. The Data Mapper Interface page is displayed.
4. On the Extract tab, specify Contact as the object and `DoNotCall = "false"` as the filter. Use the down arrow on the right to add LastName as the ORDER BY field, a LIMIT value of 3, and an OFFSET value of AfterRecord.
    
    ![The Contact object has an Extract Output Path of contact and a filter of DoNotCall = "false". Order By is set to LastName, Limit is set to 3, and Offset is set to AfterRecord.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/offsetextract.png)
5. On the Output tab, map the name and phone fields as shown.
    
    ![The contact:FirstName is mapped to FirstName. The contact:LastName is mapped to LastName. The contact:Phone is mapped to Phone.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/offsetoutput.png)
6. Go to the Preview tab. If you see an **Edit as Params** link, click it.
7. In the Input Parameters pane, click Add New Key/Value Pair. Enter `AfterRecord` as the Key and `0` (zero) as the Value. Click Execute.
    
    ![Under Input Parameters, the Key is AfterRecord and the Value is 0. Under Response, the first three contacts are listed.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/offsetpreview1.png)
    
    The first page of Contact records is retrieved.
8. Change the `AfterRecord` value to `3` and click Execute again.
    
    ![Under Input Parameters, the Key is AfterRecord and the Value is 3. Under Response, the next three contacts are listed.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/offsetpreview2.png)
    
    The second page of Contact records is retrieved. Repeat this step, incrementing the `AfterRecord` value by `3` each time, to retrieve the remaining pages.