---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 734d4665c16f7178d9b6b0ffd6662c103e0c2c158615ad8a7e0ca4c8d65fe714
title: Customize the Co-Applicant Application
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_co_applicant_role_picklist.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_co_applicant_role_picklist.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 63377aa86b717cc522fb1e0fc744c6bd62d818a1da50977b68d8734f89177a43
description: Customize the Role picklist values on the co-applicant screen. Use Apex Class to remove the picklist value Primary.
products:
  - Financial Services
release: "264"
---
# Customize the Co-Applicant Application

Customize the Role picklist values on the co-applicant screen. Use Apex Class to remove the picklist value Primary.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d72595e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d72595e69 ">To set up Digital Origination for Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d72595e69 ">
              <p style="margin-bottom:0;" dir="ltr">Digital Lending permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Create an apex file that retrieves the roles from the Applicant.Role picklist.
    1. In Setup, in the Quick Find box, enter Apex Classes, and then select **Apex Classes**.
    2. Click **New**.
    3. Enter the Apex Class.
        
        The Apex class returns all Role values except Primary Applicant.
        
        ```
        global with sharing class CoApplicantRoles implements Callable
        {
            // Dispatch actual methods
           public Object call(String action, Map<String, Object> args) {
               
               Map<String, Object> input = (Map<String, Object>)args.get('input');
               Map<String, Object> output = (Map<String, Object>)args.get('output');
               Map<String, Object> options = (Map<String, Object>)args.get('options');
        
               return invokeMethod(action, input, output, options);
           }
        
            private Object invokeMethod(String methodName, Map<String, Object> inputMap, Map<String, Object> outMap, Map<String, Object> options) 
            {
                if(methodName.equals('getCoApplicantRoles')) {
                    // this returns the applicant roles
                    return GetCoApplicantRoles(inputMap, outMap);
                }   
        
                return null;
            }
             
            /**
             * Get applicant role, excluding Primary Applicant value
             * @param inputMap input 
             * @param outputMap output from Apex
             * @return outputMap output from Apex to IP
             */
            public Object getCoApplicantRoles(Map<String, Object> inputMap, Map<String, Object> outputMap) {
                List<Map<String, Object>> optionList = new List<Map<String, Object>>();
                
                for (PicklistValueInfo role : [SELECT Label,value FROM PicklistValueInfo WHERE EntityParticle.EntityDefinition.QualifiedApiName = 'Applicant' AND EntityParticle.DeveloperName = 'Role' and isActive = true]) {
                    if (!'Primary Applicant'.equals(role.Value)) {
                        Map<String, Object> option = new Map<String, Object>();
                        option.put('name', role.Value);
                        option.put('value', role.Label);
                        optionList.add(option);
                    }
                }
                outputMap.put('options', optionList);
                return optionList;
            }
        }
        ```
    4. Save your changes.
2. Update the DigitalLendingAdditionalApplicants OmniScript.
    1. In App Launcher, select **OmniStudio**, and then select **OmniScripts**.
    2. Click **DigitalLendingAdditionalApplicants**.
    3. Click **New Version**.
    4. Expand **AdditionalApplicants** step.
    5. Click **$standardLabel.DigitalLendingAdditionalApplicants.Role**.
    6. In the Properties panel, select **Custom** for Option Source.
    7. In the Source field, enter CoApplicantRoles.getCoApplicantRoles.
    8. Click **Activate Version**.
        
        When you activate a new version of an OmniScript, the active version is automatically used in place of the non-active versions.

#### See Also

- [_Salesforce Help_: Disable the Managed Package Runtime Setting and Deploy Custom Lightning Web Components](https://help.salesforce.com/s/articleView?id=xcloud.os_enable_standard_omnistudio_runtime.htm&type=5&language=en_US)