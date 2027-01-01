---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ea31ae1c59d2310f9d59432c7bc64ec6fbc62e74e5cc60894e5ba893bc87ae76
title: Create an Omnistudio Data Mapper Turbo Extract Example (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_create_a_dataraptor_turbo_extract_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_dataraptor_turbo_extract_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8974ff575aad754230cd40d33171db330a6077376e20d1b3c9e4e85b07e02e1e
description: For the managed package runtime, a Data Mapper Turbo Extract retrieves Contacts for an Account having the specified Id.
products:
  - Omnistudio
release: "264"
---
# Create an Omnistudio Data Mapper Turbo Extract Example (Managed Package)

For the managed package runtime, a Data Mapper Turbo Extract retrieves Contacts for an Account having the specified Id.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

To download a data pack of this example for Omnistudio for Managed Packages, click [here](https://volt.my.salesforce.com/sfc/p/o0000000IKm8/a/3m0000005uNf/1kUzX8I4i37obw4OTp7V52810Hs_IzCYT4BWphgbnuM).

1. On the Data Mapper tab, click **New**.
2. Specify a **Data Mapper Interface Name**.
3. Specify an **Interface Type** of **Turbo Extract**.
4. Make sure the **Input Type** and **Output Type** are both set to **JSON**.
5. Click **Save**. The designer page is displayed.
6. Specify Contact as the Salesforce object and the **Extract Output Path**.
7. For the Filter, specify `AccountId = AccountId`.
8. Enter Name in the search field, and move FirstName and LastName to the right list.
    
    ![The Extract Output Path is Contact. The Filter is AccountId = AccountId. Under Select Fields, Name is in the search field and FirstName and LastName are selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/contactsturboextracttab.png)
9. Go to the Preview tab. If you see an **Edit as Params** link, click it.
10. Click **Add New Key/Value Pair**. Specify AccountId as the **Key** and an Account Id from your org as the **Value**.
11. Click **Execute**. Note that FirstName, LastName, and Id are retrieved for each Contact.
    
    ![Under Input Parameters, the Key is AccountId and the Value is the Id of an Account. The Response shows the LastName, FirstName, and Id of the first Contact extracted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/contactturbopreviewtab.png)