---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fd1ab910c4a3defef3b49b5679533311513f2e49e8bd064357099b280c9be453
title: Added Dimensions in the Matrix (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_added_dimensions_in_the_matrix.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_added_dimensions_in_the_matrix.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5bce2a009751a565a269fa6d366c4f9e1f37aa4b60ac0e8ebc92f4a8a716c405
description: "For the managed package runtime, you might want to look up additional dimensions in the Matrix. For example, to look up Age Range Band by gender, create two rows for each age: one for Male applicants, the other for Female applicants. Additional dimensions require additional rows."
products:
  - Omnistudio
release: "264"
---
# Added Dimensions in the Matrix (Managed Package)

For the managed package runtime, you might want to look up additional dimensions in the Matrix. For example, to look up Age Range Band by gender, create two rows for each age: one for Male applicants, the other for Female applicants. Additional dimensions require additional rows.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

![The first input column is Age Today, a range, with values 17, 17, 18, 18, 25, 25, 30, 30, and so on. The second input column is Gender, with alternating values of Female and Male. The first output column is Age Range Band, with values 1, 1, 2, 2, 3, 3, and so on. The second output column is Ages Included. Its first two values are "17.9999999 and under", its second two values are "18 - 24.9999999", and so on.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/adddimensionsmatrix.png)