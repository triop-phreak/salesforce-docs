---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 814cdce3095e222ab9639556ca1f3d589b579a79e614a4bd67e61e54834e97f9
title: Add Matrix Lookups (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_add_matrix_lookups.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_add_matrix_lookups.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 083f63c6a5254bde21df91453d36f3155307a92694b362af98860ddcbefa5908
description: For the managed package runtime, a matrix lookup step calls a calculation matrix, supplying input to the matrix and returning its output.
products:
  - Omnistudio
release: "264"
---
# Add Matrix Lookups (Managed Package)

For the managed package runtime, a matrix lookup step calls a calculation matrix, supplying input to the matrix and returning its output.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. In the Calculation Steps area, click **Add Step**.
2. Select **Matrix Lookup**.
3. In the **Matrix Name** field, enter the name of the calculation matrix.
    
    After you select the calculation matrix, the calculation step displays the matrix inputs and outputs. The system adds all columns to the Variables section. Vlocity grays out variables it adds for matrix lookups, so you can't accidentally modify or delete them.
    
    A link to the calculation matrix also appears on the calculation step.
4. To make this calculation step conditional, select **Conditional Step**.
    
    Enter the condition that will invoke this matrix lookup.
5. To include the matrix lookup output in the calculation output data, select **Include in Calculation Output**.
6. Click **Save Calculation Procedure**.