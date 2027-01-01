---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 11b2019daf869a66e68e28f7afda5ea856f227a52df59fbc97e33eec321fc1b7
title: Copy Previously Submitted Disclosure Responses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_setup_copy_disclosure_responses_from_previously_submitted_responses.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_setup_copy_disclosure_responses_from_previously_submitted_responses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d3bdb14724a655a64e5598296879bd6eb5782d08027f59bb02d8dcbdc00712d5
description: Save time and the effort of entering responses to the same questions repeated every year. By adding the prefill integration to an Omniscript, you can access data from previously submitted responses.
products:
  - Net Zero
release: "264"
---
# Copy Previously Submitted Disclosure Responses

Save time and the effort of entering responses to the same questions repeated every year. By adding the prefill integration to an Omniscript, you can access data from previously submitted responses.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d4427e72">Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">


            <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4427e72 ">To use Disclosure and Compliance Hub:</td>



            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4427e72 ">Disclosure and Compliance Hub User</td>

          </tr>
        </tbody>
      </table>

1. To fetch a previous year’s disclosure, create an Apex class that retrieves the AssessmentId using contextId.
    
    ```
    global class GetPrefillAssessmentIdUsingApex implements System.Callable {
        global Map<String, Object> call(String action, Map<String, Object> args)
        {
          Map<String, Object> inputMap = (Map<String, Object>)args.get('input');
          Map<String, Object> outputMap = (Map<String, Object>)args.get('output');
          Map<String, Object> options = (Map<String, Object>)args.get('options');
          return invokeMethod(action, inputMap, outputMap, options);
        }
        global Map<String, Object> invokeMethod(String methodName, Map<String,Object> input, Map<String,Object> output, Map<String,Object> options)
        {
          try 
          {
               getAssessmentId(input, output, options);
          }
          catch(Exception ex)
          {
            Map<String, String> errorObject = new Map<String,String>();
            errorObject.put('error', ex.getMessage());
            return errorObject;
          }
          return output;
        }
        public static void getAssessmentId(Map<String, Object> input, Map<String, Object> output, Map<String, Object> options) {
            List < Map < String, String >> UIoptions = new List<Map<String, String>>();
            String disclosureId = (String) input.get('ContextId');
            String prevDisclosureId = [Select ReplicateResponsesFromId FROM Disclosure WHERE Id = :disclosureId LIMIT 1][0].ReplicateResponsesFromId;
            
            if(prevDisclosureId == null) {
              return;
            }
            for (Disclosure ds: [Select AssessmentId FROM Disclosure WHERE Id = :prevDisclosureId LIMIT 1]) {
                Map<String, String> tempMap = new Map<String, String>();
                tempMap.put('PrevDisclosureId', prevDisclosureId);
                tempMap.put('AssessmentId', ds.AssessmentId);
                UIoptions.add(tempMap);
                output.put('RemoteActionAssessmentId', ds.AssessmentId);
            }
            System.debug(input);
            System.debug(output);
        }
    }
    ```
2. From the App Launcher, find and select **Omnistudio Integration Procedures**.
3. Click **New** and enter the details.
    1. For Integration Procedure Name, enter Disclosure\_Prefill.
    2. For Type, enter Disclosure.
    3. For Subtype, enter Prefill.
    4. Save your changes.
4. Add a prefill remote action.
    1. For Element Name, enter GetPrefillAssessmentIdUsingApex.
    2. For Remote Class, enter GetPrefillAssessmentIdUsingApex.
    3. For Remote Method, enter getAssessmentId.
5. Add an assessment remote action.
    1. For Element Name, enter GetAssessmentData.
    2. For Remote Class, enter DiscoveryFrmwrk.PrefillAssessment.
    3. For Send JSON Path, enter GetPrefillAssessmentIdUsingApex.RemoteActionAssessmentId.
    4. For Send JSON Node, enter RemoteActionAssessmentId.
6. Add a response action.
    1. For Element Name, enter AssessmentData.
    2. For Send JSON Path, enter GetAssessmentData.AssessmentDataReturned.
7. Save and activate the changes.
8. From the App Launcher, find and select **Omniscripts**.
9. Open the Omniscript form that you created for the assessment questions.
    
    See [Manage Disclosure Questionnaire Information in Discovery Framework](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_manage_disclosure_questionnaire_information_using_discovery_framework.htm&release=264.0.0&type=5 "Use Discovery Framework to import and export disclosure questions. Then generate documents based on the questions and the document template as part of an Omniscript guided interaction flow.").
10. Deactivate the Omniscript.
11. Drag **Integration Procedure Action** to the canvas.
12. In the Properties panel, for Integration Procedure, enter Disclosure\_Prefill and select **Disclosure\_Prefill** from the search list.
13. Save and activate the changes.

#### See Also

- [_Salesforce Developer_: Apex Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.244.0.apexcode.meta/apexcode/apex_dev_guide.htm)
- [_Salesforce Developer_: DiscoveryFramework\_Prefill Integration Procedure](https://developer.salesforce.com/docs/atlas.en-us.244.0.industries_reference.meta/industries_reference/discoveryframework_prefill_integration_procedure.htm)