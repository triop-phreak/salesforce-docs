---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 06bd9f06ba43503016aadfb0f266a686231b6abf6c77c669032c17c8f7e4c2da
title: Apex Class for the Select Member Benefits Widget Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/widgets_apex_benefit_select.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.widgets_apex_benefit_select.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 49925778d8e4fce13b23359f0e16bb4c88a3056acb85a038b115e0ec2a95dc33
description: Customize the Select Member Benefits widget template by adding to the widget, components, and data that aren’t available by default. For example, add the Description field below the benefit name to show members the details of each benefit.
products:
  - Loyalty Management
release: "264"
---
# Apex Class for the Select Member Benefits Widget Template

Customize the Select Member Benefits widget template by adding to the widget, components, and data that aren’t available by default. For example, add the Description field below the benefit name to show members the details of each benefit.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Loyalty Management</td></tr></tbody></table>

```
global class WidgetSelectMemberBenefits implements System.Callable {
global Object call(String action, Map<String, Object> arguments) {
        Map<String, Object> input = (Map<String, Object>)arguments.get ('input');
        Map<String, Object> output = (Map<String, Object>) arguments.get('output');
        Map<String, Object> options = (Map<String, Object>) arguments.get('options');
        if (action == 'getBenefitsInfo') {
            return getBenefitsInfo(input, output, options);
        } else if (action == 'saveMemberBenefits') {
            return saveMemberBenefits(input, output, options);
        }
        return null;
    }
    class BenefitsInfo {
        String benefitId ;
        String benefitName;
        String imageUrl;
        Boolean isBenefitAlreadySelected = false;
        Boolean canUnselect = false;
    }
    
    private Map<String, Object> getBenefitsInfo(Map<String, Object> input, Map<String, Object> output, Map<String, Object> options) {
        Long startTimeInMillis = System.currentTimeMillis();
        String membershipNumber = (String) input.get ('membershipNumber');
        String programName = (String) input.get ('programName');
        String sourceType = (String) input.get ('sourceType');
        String numberOfBenefitsToSelectString = (String) input.get ('numberOfBenefitsToSelect');
        
        String startDateString = (String) input.get ('startDate');
        String endDateString = (String) input.get ('endDate');
        Date startDate = null;
        Date endDate = null;
        try{
            startDate = Date.valueOf(startDateString);
            endDate = Date.valueOf(endDateString);
        }
        catch(Exception e){
        }
        
        Integer maximumAllowedBenefits = numberOfBenefitsToSelectString != null && numberOfBenefitsToSelectString.isNumeric()  ? Integer.valueOf(numberOfBenefitsToSelectString) : null;

        Map<String, Object> benefitsMap = new Map<String, Object>();
        List<BenefitsInfo> listOfBenefitsInfo = new List<BenefitsInfo>();

        List<String> activeSourceType = getActiveSourceType();
        if(!activeSourceType.contains(sourceType)){
            sourceType = null;
        }

        List<LoyaltyProgramMember> memberId = [
            select Id
            from LoyaltyProgramMember
            where MembershipNumber = :membershipNumber
            and ProgramId in (select id from LoyaltyProgram where Name = :programName)
        ];

        if(programName!= null){
            List<LoyaltyProgram> programId = [
            select Id
            from LoyaltyProgram
            where Name = :programName
            ];
            if(programId.size() == 0 || memberId.size() == 0 || maximumAllowedBenefits == null){
                programName = null;
            }
        }

        List <Benefit> listOfBenefits = [select Id, ImageUrl, Name from Benefit where isBenefitSelectionAllowed = true and IsActive = true and BenefitType.LoyaltyProgram.Name = :programName];
        List<MemberBenefit> listOfMemberBenefit = [select BenefitId from MemberBenefit where MemberId in :memberId and SourceType = :sourceType and Status != 'Expired'];
        Integer alreadySelectedCount = 0;

        for (Benefit b : listOfBenefits) {
            BenefitsInfo benefitsInfo = new BenefitsInfo();
            benefitsInfo.benefitName = b.Name;
            benefitsInfo.imageUrl = b.ImageUrl;
            benefitsInfo.benefitId = b.Id;
            
            for (MemberBenefit m : listOfMemberBenefit) {
                benefitsInfo.isBenefitAlreadySelected = (m.BenefitId == b.id);
                benefitsInfo.canUnselect = benefitsInfo.isBenefitAlreadySelected;
                if (m.BenefitId == b.id) {
                    alreadySelectedCount = alreadySelectedCount + 1;
                    break;
                }
            }
            listOfBenefitsInfo.add(benefitsInfo);
        }
        
        benefitsMap.put('benefits', listOfBenefitsInfo);
        benefitsMap.put('benefitsExists', !listOfBenefitsInfo.isEmpty());
        benefitsMap.put('programName', programName);
        benefitsMap.put('membershipNumber', membershipNumber);
        benefitsMap.put('alreadySelectedCount', alreadySelectedCount);
        benefitsMap.put('numberOfBenefitsToSelect', maximumAllowedBenefits);
        benefitsMap.put('sourceType', sourceType);
        benefitsMap.put('startDate', startDate);
        benefitsMap.put('endDate', endDate);
        benefitsMap.put('editMode', alreadySelectedCount==0);
        
        output.put('benefitInfo', benefitsMap);

        return output;
    }
    
    private Map<String, Object> saveMemberBenefits(Map<String, Object> input, Map<String, Object> output, Map<String, Object> options) {
        Long startTimeInMillis = System.currentTimeMillis();
        String errorMessage = 'We can’t process the selected benefits because of an error.';
        Map<String, Object> result = new Map<String,Object>();
        String membershipNumber = (String) input.get ('membershipNumber');
        String programName = (String) input.get ('programName');
        String benefitString = (String) input.get ('benefitSelected');
        Integer maximumAllowedBenefits = (String) input.get ('numberOfBenefitsToSelect')!=null ? Integer.valueOf((String) input.get ('numberOfBenefitsToSelect')) : 0;
        if(maximumAllowedBenefits<=0){
            result.put('status',false);
            result.put('error',errorMessage);
            output.put('result',result);
            return output;
        }
        String sourceType = (String) input.get ('sourceType');
        List<String> activeSourceType = getActiveSourceType();
        if(!activeSourceType.contains(sourceType)){
            result.put('status',false);
            result.put('error',errorMessage);
            output.put('result',result);
            return output;
        }
        
        String startDateString = (String) input.get ('startDate');
        String endDateString = (String) input.get ('endDate');
        Date startDate = null;
        Date endDate = null;
        try{
            startDate = Date.valueOf(startDateString);
            endDate = Date.valueOf(endDateString);
        }
        catch(Exception e){
        }
        if(startDate == null || endDate == null || startDate > endDate){
            result.put('status',false);
            result.put('error',errorMessage);
            output.put('result',result);
            return output;
        }

        List<String> splitString = benefitString.split(',');
        Map<String, Integer> benefitMap = new Map<String, Integer>();
        Map<String, String> benefitLastSelectionMap = new Map<String, String>();
        Set <String> benefitToBeInserted = new Set <String>();
        Set <String> benefitToBeDeleted = new Set <String>();
        for (String s : splitString) {
            List<String> individualBenefitId = s.split(':');
            if (individualBenefitId.size() == 2) {
                if (benefitMap.containsKey(individualBenefitId[1])) {
                    benefitMap.put(individualBenefitId[1], benefitMap.get (individualBenefitId[1]) + 1);
                    benefitLastSelectionMap.put(individualBenefitId[1], individualBenefitId[0]);
                } else {
                    benefitMap.put(individualBenefitId[1], 1);
                    benefitLastSelectionMap.put(individualBenefitId[1], individualBenefitId[0]);
                }
            }
        }
        for (String s : splitString) {
            List<String> individualBenefitId = s.split(':');
            if (individualBenefitId.size() == 2) {
                if (Math.mod(benefitMap.get (individualBenefitId[1]), 2) != 0) {
                    if (benefitLastSelectionMap.get (individualBenefitId[1]) == 'S') {
                        benefitToBeInserted.add(individualBenefitId[1]);
                    } else if (benefitLastSelectionMap.get (individualBenefitId[1]) == 'U') {
                        benefitToBeDeleted.add(individualBenefitId[1]);
                    }
                }
            }
        }
        List<LoyaltyProgramMember> memberId = [
            select Id
            from LoyaltyProgramMember
            where MembershipNumber = :membershipNumber
            and ProgramId in (select id from LoyaltyProgram where Name = :programName)
        ];
        boolean dmlResult = false;
        if(memberId.size() == 1){
            Integer alreadySelectedBenefit = [Select Count() from MemberBenefit where MemberId = :memberId.get(0).Id and SourceType = :sourceType and Status!='Expired'];
            Integer totalBenefitAfterInsertion = (benefitToBeInserted.size() - benefitToBeDeleted.size()) + alreadySelectedBenefit;
            if(totalBenefitAfterInsertion > maximumAllowedBenefits){
                result.put('status', false);
                result.put('error','Select upto '+ maximumAllowedBenefits + ' benefits.');
                output.put('result',result);
                return output;
            }
            else if(totalBenefitAfterInsertion < maximumAllowedBenefits){
                result.put('status', false);
                result.put('error','Select at least '+ maximumAllowedBenefits + ' benefits.');
                output.put('result',result);
                return output;
            }
            if (benefitToBeInserted.size() > 0 && memberId.size() == 1) {
                
                List<Benefit> benefitsCheck = [select id, Name from Benefit where id in :benefitToBeInserted and isBenefitSelectionAllowed = true and IsActive = true];
                List<MemberBenefit> memberBenefitList = new List<MemberBenefit>();
                
                boolean isInserted = false;
                for (Benefit b : benefitsCheck) {
                    MemberBenefit memberBenefit = new MemberBenefit();
                    memberBenefit.Name = b.Name;
                    memberBenefit.MemberId = memberId[0].id ;
                    memberBenefit.SourceType = sourceType;
                    memberBenefit.Status = 'Processed';
                    memberBenefit.BenefitId = b.Id;
                    memberBenefit.EndDate = endDate;
                    memberBenefit.StartDate = startDate;
                    memberBenefitList.add(memberBenefit);
                }
                
                if (memberBenefitList.size() > 0) {
                    isInserted = true;
                    Database.SaveResult[] saveResult = Database.Insert (memberBenefitList, true);
                    for (Database.SaveResult sr : saveResult) {
                        if (!sr.isSuccess()) {
                            isInserted = false ;
                            break;
                        }
                    }
                }
                dmlResult = isInserted;
            } if (benefitToBeDeleted.size() > 0 && memberId.size() == 1) {
                Boolean isDeleted = true;
                String loyaltyProgramMemberId = memberId[0].id;
                try {
                    MemberBenefit[] toBeDeletedMemberBenefits = [SELECT Id, Name FROM MemberBenefit WHERE BenefitId in :benefitToBeDeleted AND MemberId = :loyaltyProgramMemberId];
                    delete toBeDeletedMemberBenefits;
                } catch (Exception e) {
                    isDeleted = false;
                }
                dmlResult = isDeleted;
            }
        }
        if(dmlResult == false){
            result.put('error',errorMessage);
        }
        result.put('status',dmlResult);
        output.put('result',result);

        return output;
    }
    private List<String> getActiveSourceType(){
        List<Schema.PicklistEntry> sourceTypeValues = MemberBenefit.SourceType.getDescribe().getPickListValues();
        List<String> activeSourceTypeEntries = new List<String>();
        for (Schema.PicklistEntry value : sourceTypeValues) {
            if (value.isActive()) {
                activeSourceTypeEntries.add(value.getValue());
            }
        }
        return activeSourceTypeEntries;
    }
}
```

#### See Also

- [_Salesforce Help_: Select Member Benefits Widget Template](https://help.salesforce.com/s/articleView?id=xcloud.widgets_benefits_select.htm&release=264.0.0&type=5 "The Select Member Benefits widget template can be used to let members select benefits from the ones available to them. Loyalty program managers can decide the benefits to be made available on the widget, for selection by the members.")