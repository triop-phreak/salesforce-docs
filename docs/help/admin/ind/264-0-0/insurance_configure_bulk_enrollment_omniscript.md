---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 270199215b211742127c720532ea6870909849acb09e11280ed81759d08232fa
title: Configure the Bulk Enrollment OmniScript
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_configure_bulk_enrollment_omniscript.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_configure_bulk_enrollment_omniscript.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0c85fe49b856b91402e2891dcbafdda01b95d6c0ad2da026cbfdab1da9a9dd22
description: Customize the OmniScript that guides users through uploading census data for Group Benefits bulk enrollments and that creates the related objects in the Salesforce data model.
products:
  - Insurance
release: "264"
---
# Configure the Bulk Enrollment OmniScript

Customize the OmniScript that guides users through uploading census data for Group Benefits bulk enrollments and that creates the related objects in the Salesforce data model.

1. From the App Launcher, find and select **OmniScripts**.
2. Click **Import** and upload the sample `LGE OS.json` file you extracted from the `LargeGroupEnrollment_Artifacts` static resource.
3. Add the Bulk Enrollment OmniScript with insOsEnrollmentCensus Lightning web component to the account page.
    
    ![Adding the Bulk Enrollment OS with insOsEnrollmentCensus LWC to the account page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/g/gb_accountpage_enrollcensus_800.png)
4. Open the **OmniScript** and reactivate it.
    
    For new hire enrollments, also complete these steps:
    
    1. In the imported OmniScript, for the upload step that uses insOsEnrollmentCensus LWC, add a **isNewHire** input property and set it to `true`.
        
        ![Adding a isNewHire property and setting it to true for upload step that uses insOsEnrollmentCensus LWC](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/m-n/new_hire_omniscript.png)
    2. In the step that calls the Integration Procedure after the census upload, there's a remote action to call the `InsEnrollmentServiceStd:enrollMembersAsync`. For that remote action, add a **isNewHire** remote action and set it to `true`.
        
        ![Adding a isNewHire property and setting it to true for the remote action](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/m-n/new_hire_os.png)
    3. Reactivate the OmniScript.

- **[Get to Know the Default Configuration and Possible Customization for Bulk Enrollment OmniScript](https://help.salesforce.com/s/articleView?id=ind.insurance_get_to_know_the_default_configuration_and_possible_customization_for_bulk_enrollment_os.htm&release=264.0.0&type=5)**  
    Understand the default configuration of bulk enrollment OmniScript and customize it according to your business requirement.