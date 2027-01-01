---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 49b692829978f10b7623e25072c214d28d314d35407fa766a5f6034fb7d91099
title: Apex Class for the Join Loyalty Program Widget Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/widgets_program_join_widget.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.widgets_program_join_widget.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eb8c8c79119ee741c8b8a17368232d629e95af7ee39ef2d4acd371feef4c6bef
description: Customize the Join Loyalty Program widget template by adding to the widget, components, and data that aren’t available by default. For example, add a button that redirects members to your shopping site after they’ve joined the loyalty program.
products:
  - Loyalty Management
release: "264"
---
# Apex Class for the Join Loyalty Program Widget Template

Customize the Join Loyalty Program widget template by adding to the widget, components, and data that aren’t available by default. For example, add a button that redirects members to your shopping site after they’ve joined the loyalty program.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Loyalty Management</td></tr></tbody></table>

```
global class WidgetJoinLoyaltyProgram implements System.Callable {
    public Object call(String action, Map<String, Object> arguments) {
        Map<String, Object> input = (Map<String, Object>)arguments.get('input');
        Map<String, Object> output = (Map<String, Object>)arguments.get('output');
        Map<String, Object> options = (Map<String, Object>)arguments.get('options');
        if (action == 'getProgramDetails') {
            return getProgramDetails(input, output, options);
        }
        if (action == 'enrollMemberToLoyaltyProgram') {
            return enrollMemberToLoyaltyProgram(input, output, options);
        }
        return null;
    }

    class ProgramDetails {
        String programName;
        String programDescription;
        String membershipNumber;
        Boolean termsAndConditions;
        String termsAndConditionsUrl;
        Boolean success;
    }

    class EnrollResponse {
        boolean success;
        String message;
        string membershipNumber;
    }

    private Map<String, Object> getProgramDetails(Map<String, Object> input, Map<String, Object> output, Map<String, Object> options) {
        Long startTimeInMillis = System.currentTimeMillis();
        ProgramDetails programDetails = new ProgramDetails();
        List<LoyaltyProgram> programs = [SELECT Name, Description From LoyaltyProgram WHERE Name =: (String)input.get('programName')];
        if (programs.isEmpty()) {
            programDetails.success = false;
        } else {
            LoyaltyProgram program = programs.get(0);
            String membershipNumber = (String)input.get('membershipNumber');
            String termsAndConditionsUrl = (String)input.get('termsAndConditionsUrl');
            programDetails.programName = program.Name;
            programDetails.programDescription = program.Description != null ? program.Description : '';
            programDetails.termsAndConditions = true;
            programDetails.termsAndConditionsUrl = isEmpty(termsAndConditionsUrl) ? null : termsAndConditionsUrl;
            programDetails.membershipNumber = isEmpty(membershipNumber) ? '' : membershipNumber;
            programDetails.success = true;
        }

    private Map<String, Object> enrollMemberToLoyaltyProgram(Map<String, Object> input, Map<String, Object> output, Map<String, Object> options) {
        Long startTimeInMillis = System.currentTimeMillis();
        EnrollResponse enrollresponse = new EnrollResponse();
        if (blankInput(input)) {
            enrollResponse.success = false;
            enrollResponse.message = 'Complete all the fields and then try again.';
            output.put('enrollMemberResponse', enrollResponse);
            LoyaltyApexLogManager.writeWidgetErrorLog('JoinLoyaltyProgram', 'enrollMemberToLoyaltyProgram',
                                                      System.currentTimeMillis() - startTimeInMillis,
                                                      enrollResponse.success, enrollResponse.message);
            return output;
        }
        String membershipNum = (String)input.get('membershipNumber');
        if (isEmpty(membershipNum)) {
            enrollResponse.success = false;
            enrollResponse.message = 'Something went wrong. Try again later.';
            output.put('enrollMemberResponse', enrollResponse);
            LoyaltyApexLogManager.writeWidgetErrorLog('JoinLoyaltyProgram', 'enrollMemberToLoyaltyProgram',
                                                      System.currentTimeMillis() - startTimeInMillis,
                                                      enrollResponse.success, enrollResponse.message);
            return output;
        }

        ConnectApi.IndividualMemberInput individualMemberInput = new ConnectApi.IndividualMemberInput();
        ConnectApi.MemberContactInput memberContactInput = new ConnectApi.MemberContactInput();
        individualMemberInput.enrollmentDate = datetime.now();
        individualMemberInput.memberStatus = 'Active';
        individualMemberInput.membershipNumber = membershipNum;
        memberContactInput.firstName = (String) input.get('firstName');
        memberContactInput.lastName = (String) input.get('lastName');
        memberContactInput.email = (String) input.get('emailAddress');
        Map<String, String> additionalFields = new Map<String, String>();
        additionalFields.put('Phone', (String) input.get('phoneNumber'));
        memberContactInput.additionalContactFieldValues = additionalFields;
        individualMemberInput.associatedContactDetails = memberContactInput;
        try{
            ConnectApi.LoyaltyManagementConnect.enrollIndividualMember((String) input.get('programName'), individualMemberInput);
            enrollResponse.success = true;
            enrollResponse.membershipNumber = membershipNum;
            enrollResponse.message = 'Enrolled Successfully';
        } catch (ConnectApi.ConnectApiException e){
            enrollResponse.success = false;
            enrollResponse.message = e.getMessage();
        }
        output.put('enrollMemberResponse', enrollResponse);
        LoyaltyApexLogManager.writeWidgetExecutionLog('JoinLoyaltyProgram', 'enrollMemberToLoyaltyProgram',
                                                      System.currentTimeMillis() - startTimeInMillis,
                                                      enrollResponse.success);
        return output;
    }

    private boolean blankInput (Map<String, Object> input) {
        if (isEmpty((String)input.get('firstName')) ||
            isEmpty((String)input.get('lastName')) ||
            isEmpty((String)input.get('phoneNumber')) ||
            isEmpty((String)input.get('emailAddress'))) {
            return true;
        }
        return false;
    }

    private boolean isEmpty(String field){
        if (field == null || field == '') {
            return true;
        }
        return false;
    }
}
```

#### See Also

- [_Salesforce Help_: Join Loyalty Program Widget Template](https://help.salesforce.com/s/articleView?id=xcloud.widgets_program_join.htm&release=264.0.0&type=5 "The Join Loyalty Program widget template lets your customers join your loyalty program. Customers can fill up a simple form within the widget and join your loyalty program.")