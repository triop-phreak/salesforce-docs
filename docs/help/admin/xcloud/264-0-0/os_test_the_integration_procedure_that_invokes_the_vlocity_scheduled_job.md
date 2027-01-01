---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 37e7061a2e370b0df14c3f400d9a5898d3629405962235637ff51869f0d4c2c4
title: Test the Integration Procedure that Invokes the Vlocity Scheduled Job (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_test_the_integration_procedure_that_invokes_the_vlocity_scheduled_job.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_test_the_integration_procedure_that_invokes_the_vlocity_scheduled_job.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ca64154eed36c7322399fe8016c7033cf500d2d98a363f91e008ca7ac28688ed
description: For the managed package runtime, the fifth and final step in creating the Batch Action example is to test the Integration Procedure that invokes the Vlocity Scheduled Job.
products:
  - Omnistudio
release: "264"
---
# Test the Integration Procedure that Invokes the Vlocity Scheduled Job (Managed Package)

For the managed package runtime, the fifth and final step in creating the Batch Action example is to test the Integration Procedure that invokes the Vlocity Scheduled Job.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. Go to the Preview tab in the invoking Integration Procedure.
2. In the Input Parameters panel, provide input with the following structure, using an Account Id and names of your choice:
    
    ```
    {
        "AccountId": "0016100001BKL4uAAH",
        "Contacts": [
            {
                "Name": {
                    "First": "John",
                    "Last": "Doe"
                }
            },
            {
                "Name": {
                    "First": "June",
                    "Last": "Doe"
                }
            }
        ]
    }
    ```
3. Click **Execute**.
    
    The Scheduled Job calls the Integration Procedure twice. The first time, the job sends this input:
    
    ```
    {"Name":{"First":"John","Last":"Doe"},"vlcInputMap":{"AccountId":"0016100001BKL4uAAH","Contacts":[{"Name":{"First":"John","Last":"Doe"}},{"Name":{"First":"June","Last":"Doe"}}]}}
    ```
    
    Note that the first list item is extracted and listed separately from the full Batch Action input under the `vlcInputMap` node.
    
    The second time, the job sends this input:
    
    ```
    {"Name":{"First":"June","Last":"Doe"},"vlcInputMap":{"AccountId":"0016100001BKL4uAAH","Contacts":[{"Name":{"First":"John","Last":"Doe"}},{"Name":{"First":"June","Last":"Doe"}}]}}
    ```
    
    Note that the second list item is extracted.
4. Check your email. You should see an email with a subject such as **Apex Job Completed: 7074N00007LP8kYQAT**. The Id in the subject is for the Vlocity Scheduled Job record.
5. Go to the Contacts tab.
6. Change the List View from **Recently Viewed** to **All Contacts**.
7. Type each of the Contact names in the Search field to verify that they were created.