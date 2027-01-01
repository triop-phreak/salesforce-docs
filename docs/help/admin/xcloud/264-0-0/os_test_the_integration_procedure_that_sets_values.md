---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8e39514a7ddeabaa310622801298f9d19711e40c4d481fd1b6421d369148e810
title: Test the Integration Procedure that Sets Values (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_test_the_integration_procedure_that_sets_values.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_test_the_integration_procedure_that_sets_values.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 42e1e557928f7e338db071b260d61791e4ec9c0245c9507b06579491ca8a486f
description: For the managed package runtime, after you have created the Integration Procedure that demonstrates Set Values action uses, the final step is to test it.
products:
  - Omnistudio
release: "264"
---
# Test the Integration Procedure that Sets Values (Managed Package)

For the managed package runtime, after you have created the Integration Procedure that demonstrates Set Values action uses, the final step is to test it.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. Go to the Preview tab.
2. Click **Edit as JSON**.
3. Paste the following input into the Input Parameters panel:
    
    `{     "Name": {         "FirstName": "John",         "LastName": "Smith"     },     "Finances": {         "GrossIncome": "100000",         "Expenses": "60000"     } }`
4. Click **Execute**. The output data has the following structure:
    
    ```
    {
      "Output": {
        "FullName": "John Smith",
        "Department": "Development",
        "AfterTaxIncome": 70000,
        "NetIncome": 10000,
        "Location": "San Francisco",
        "LocationCode": "Code is 2345",
        "FirstOfThisMonth": "2020-02-01"
      }
    }
    ```