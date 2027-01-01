---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8f0d5afe11c446f1506332944a6033f5ccadf09477ada4edf87d1caafe88deb7
title: Connect to a Benefits Verification Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_benefit_verification_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_benefit_verification_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4b3733ed77da1716988574eaec029bce3ba8830104eb91271d4e088b459fccff
description: Connect Health Cloud to each external service that contains benefit coverage information for members and patients.
products:
  - Health
release: "264"
---
# Connect to a Benefits Verification Service

Connect Health Cloud to each external service that contains benefit coverage information for members and patients.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                or Life Sciences Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d243430e58">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d243430e58 ">To create code set records:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d243430e58 ">
              <p>Health Cloud Starter (for Life Sciences Cloud) permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Health Cloud Foundation (for Health Cloud) permission set</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d243430e58 ">To view external credentials:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d243430e58 ">View Setup and Configuration</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d243430e58 ">To create, edit, or delete external credentials:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d243430e58 ">Manage Named Credentials or Customize Application</td>
          </tr>
        </tbody>
      </table>

Before you begin:

- Create an Apex class to connect to your verification service. Visit the See Also links for details about the Verify Benefits API and implementing Apex for the verification of benefits.
- Create a named credential to support authenticated callouts. A named credential specifies the URL of a callout endpoint and its required authentication parameters in one definition. To simplify the setup of authenticated callouts, specify a named credential as the callout endpoint. Visit the See Also link to learn how to create a named credential.

1. Populate the Code Set object with the Service Type Codes you need.
    
    You can have up to 180 codes. See the [X12 Service Type Codes reference](https://x12.org/codes/service-type-codes) for a full list.
    
    1. In the Code Set object, add a value to the Code Set Type picklist field for service type codes. Give the value a name such as Service Type Codes for Benefit Verification.
    2. Create service type codes by selecting the picklist value in the Code Set Type field.
2. From Setup, search for and select Care Benefit Verification Settings.
3. Click **New Care Benefit Verification Settings**.
4. Give this connection a meaningful label.
    
    For example, indicate which specific service is verifying benefits to distinguish these settings from settings for other verification services.
5. Specify the Apex class you created to connect to your verification service.
6. In **Care Benefit Verification URI Path**, provide a link to the endpoint where Health Cloud can access the verification service data.
7. If these settings are for the default service, select **Default**.
    
    If your organization supports multiple payers, you can have different benefit verification services. One of them must be the default so that all verification requests work.
8. In Service Type Source System, specify the external EHR system where this verification stores its service type codes.
9. In Care Benefit Verification Service Named Credential, provide the login information that authorizes Health Cloud to connect to the external system.
10. Enter the name of the organization that's issuing the verification request.
11. Specify the National Provider Identifier number that identifies your organization in benefits verification requests.
    
    Your NPI is recorded in the [NPPES NPI Registry](https://npiregistry.cms.hhs.gov/).
12. For Code Set Type, enter the grouping of service type codes that this configuration supports.
13. In General Plan Service Type Code, specify the code that describes the plan benefits as a whole.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_tip.png)
    
    Tip This code is usually 30, which stands for plan coverage and general benefits for the member's policy or contract.

#### See Also

- [Salesforce Setup Guide: Named Credentials](https://help.salesforce.com/articleView?id=xcloud.named_credentials_about.htm&type=5&language=en_US)
- [Health Cloud Developer Guide: Benefit Verification](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/benefit_verification_api_intro.htm)
- [Health Cloud Developer Guide: HealthCloudExt Namespace for Benefit Verification](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/apex_namespace_healthcloudext_benefit_verification.htm)