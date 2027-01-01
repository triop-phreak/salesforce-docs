---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 377ca033bd25261af4c9f3b38eb773808c2668a87f2d1bb5dbc861a5d9406e7b
title: Apex Class for the View Cumulative Promotion Progress Widget Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/widgets_apex_promotion_cumulative.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.widgets_apex_promotion_cumulative.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1267112ca0577dfba5a6eeaa40c3958f99f146c2c7e17f82188efd6fe59b6d1f
description: Customize the View Cumulative Promotion Progress widget template by adding to the widget, components, and data that aren’t available by default. For example, replace the progress bar with a progress indicator of your choice.
products:
  - Loyalty Management
release: "264"
---
# Apex Class for the View Cumulative Promotion Progress Widget Template

Customize the View Cumulative Promotion Progress widget template by adding to the widget, components, and data that aren’t available by default. For example, replace the progress bar with a progress indicator of your choice.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Loyalty Management</td></tr></tbody></table>

```
global class WidgetCumulativePromotions implements System.Callable {
    global Object call(String action, Map<String, Object> arguments) {
        Map<String, Object> input = (Map<String, Object>)arguments.get('input');
        Map<String, Object> output = (Map<String, Object>)arguments.get('output');
        Map<String, Object> options = (Map<String, Object>)arguments.get('options');
        if (action == 'getAttributeValue') {
            return getAttributeValue(input, output, options);
        }
        return null;
    }
    
    class CumulativePromotionOutput {
        Integer currentValue;
        Integer targetValue;
        Integer differenceValue;
        boolean isSuccess;
        String errorMessage;
        String promotionName;
        String description;
        Integer progress;
        boolean eligibleMemberPromotion;
        String navigateUrl;
        boolean isVisible;
        boolean isThresholdBreached;
    }
    private Map<String, Object> getAttributeValue(Map<String, Object> input, Map<String,Object> output, Map<String, Object> options) {
        Long startTimeInMillis = System.currentTimeMillis();
        String membershipNumber = (String)input.get('membershipNumber');
        String programName = (String)input.get('programName');
        String attributeName = (String)input.get('attributeName');
        String promotionName = (String)input.get('promotionName');
        String thresholdValue = (String)input.get('threshold');
        String navigateUrl = (String)input.get('navigateUrl');

        Integer threshold=0;
        if(!String.isEmpty(thresholdValue) && thresholdValue != '{Session.Threshold}') {
            threshold=Integer.valueOf(thresholdValue);
        }
        
        
        CumulativePromotionOutput cpOutput = new CumulativePromotionOutput();
        
        if(String.isEmpty(membershipNumber) || String.isEmpty(programName) || String.isEmpty(attributeName) || String.isEmpty(promotionName)) {
            cpOutput.isSuccess=false;
            cpOutput.errorMessage='Missing mandatory input values';
            output.put('CumulativePromotionResponse', cpOutput);
            return output;
        }

        else if(membershipNumber == '{Session.MembershipNumber}' || programName == '{Session.ProgramName}' || attributeName == '{Session.AttributeName}' || promotionName == '{Session.PromotionName}') {
            cpOutput.isSuccess=false;
            cpOutput.errorMessage='Missing mandatory input values';
            output.put('CumulativePromotionResponse', cpOutput);
            return output;
        }

        List<LoyaltyPgmMbrAttributeVal> values = [SELECT CurrentValue,Id, LoyaltyPgmEngmtAttribute.LoyaltyProgramId, LoyaltyPgmEngmtAttribute.TargetValue,LoyaltyPgmEngmtAttribute.Name, LoyaltyProgramMember.MembershipNumber, LoyaltyProgramMemberId, ResetCount, StartDate, EndDate, LoyaltyPgmEngmtAttribute.MaximumResetCountPerPeriod FROM LoyaltyPgmMbrAttributeVal where LoyaltyProgramMember.MembershipNumber=: membershipNumber AND LoyaltyPgmEngmtAttribute.Name=: attributeName AND StartDate <= TODAY AND EndDate >= TODAY AND LoyaltyPgmEngmtAttribute.LoyaltyProgram.Name=: programName];
        if(values != null && values.size() > 0) {
            if(values.get(0).ResetCount != null && values.get(0).LoyaltyPgmEngmtAttribute.MaximumResetCountPerPeriod != null) {
                Integer resetCount = Integer.valueOf(values.get(0).ResetCount);
                Integer maxResetCount = Integer.valueOf(values.get(0).LoyaltyPgmEngmtAttribute.MaximumResetCountPerPeriod);
                Integer currentValue = Integer.valueOf(values.get(0).CurrentValue);
                Integer targetValue = Integer.valueOf(values.get(0).LoyaltyPgmEngmtAttribute.TargetValue);
                Double completedPercentage = (currentValue*100)/targetValue;
                if(completedPercentage >= threshold && resetCount < maxResetCount) {
                    String loyaltyProgramMemberId = values.get(0).LoyaltyProgramMemberId;
                    List<LoyaltyPgmMbrPromEligView> eligibility = [SELECT LoyaltyProgramMemberId,MemberEligibilityCategory,PromotionName, Description FROM LoyaltyPgmMbrPromEligView WHERE LoyaltyProgramMemberId=: loyaltyProgramMemberId AND MemberEligibilityCategory = 'Eligible' AND  PromotionName=: promotionName AND LoyaltyProgram.Name=: programName];
                    if(eligibility != null && eligibility.size() > 0) {
                        cpOutput.promotionName=(String)eligibility.get(0).PromotionName;
                        cpOutput.description=(String)eligibility.get(0).Description;
                        cpOutput.currentValue= currentValue;
                        cpOutput.targetValue= targetValue;
                        cpOutput.differenceValue=targetValue-currentValue;
                        cpOutput.isSuccess=true;
                        cpOutput.errorMessage=null;
                        cpOutput.eligibleMemberPromotion=true;
                        cpOutput.progress=Integer.valueOf(completedPercentage);
                        cpOutput.navigateUrl=navigateUrl;
                        output.put('progress',Integer.valueOf(completedPercentage));
                    }
                    else {
                        cpOutput.errorMessage='Member not eligible for promotion';
                        cpOutput.eligibleMemberPromotion=false;
                    }
                    
                }
                 else {
                    cpOutput.errorMessage='threshold breached or reset count limit over';
                    cpOutput.isThresholdBreached = true;
                }
            }
        }
        else
            cpOutput.errorMessage='No attribute value found';
        output.put('CumulativePromotionResponse', cpOutput);
        return output;
    }
}
```

#### See Also

- [_Salesforce Help_: View Cumulative Promotion Progress Widget Template](https://help.salesforce.com/s/articleView?id=xcloud.widgets_promotion_cumulative.htm&release=264.0.0&type=5 "The View Cumulative Promotion Progress lets members view their progress towards achieving the target of an engagement attribute. The widget also contains a button that redirects members to your shopping site.")