---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ff89ad85162c8adc75d0a112362675e912b7e62e531f92d60069cdb7d7af18d1
title: Apex Class for the View Member Benefits Widget Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/widgets_apex_benefit_view.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.widgets_apex_benefit_view.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5d32e385763741f445e5a432aa5807a1aafd8bd1d074a6f0455c999c920b7fa1
description: Customize the View Member Benefits widget template by adding to the widget, components, and data that aren’t available by default. For example, add benefits and make benefits that have expired in the last month unavailable.
products:
  - Loyalty Management
release: "264"
---
# Apex Class for the View Member Benefits Widget Template

Customize the View Member Benefits widget template by adding to the widget, components, and data that aren’t available by default. For example, add benefits and make benefits that have expired in the last month unavailable.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Loyalty Management</td></tr></tbody></table>

```
global class WidgetMemberBenefits implements System.Callable {
    global Object call(String action, Map<String, Object> arguments) {
            Map<String, Object> input = (Map<String, Object>)arguments.get('input');
            Map<String, Object> output = (Map<String, Object>)arguments.get('output');
            Map<String, Object> options = (Map<String, Object>)arguments.get('options');
            if (action == 'getMemberBenefitsInfo') {
                return getMemberBenefitsInfo(input, output, options);
            }
            return null;
        }

        class MemberBenefitsInfo {
            String benefitName;
            String imageUrl;
            String benefitDescription;
            boolean isSuccess;
        }

        private Map<String, Object> getMemberBenefitsInfo(Map<String, Object> input, Map<String, Object> output, Map<String, Object> options) {
            Long startTimeInMillis = System.currentTimeMillis();
            Boolean memberBenefitsExist = true;

            String programName= (String)input.get('programName');
            if(programName == null || (String.isEmpty(programName)) || programName == '{Session.ProgramName}'){
                output.put('programName', null);
                return output;
            }

            List<LoyaltyProgramMember> programMembers = [SELECT Id, Program.Name From LoyaltyProgramMember WHERE MembershipNumber =: (String)input.get('membershipNumber') AND Program.Name =: (String)input.get('programName')];
            List<MemberBenefitsInfo> memberBenefitsInfo = new List<MemberBenefitsInfo>();
            
            Integer benefitsCount = 0;
            String maxLimitString= (String)input.get('maxLimit');
            Integer maxLimit = maxLimitString != null && maxLimitString.isNumeric() ? Integer.valueOf(maxLimitString) : 0;
            if (!programMembers.isEmpty()) {
                ConnectApi.MemberBenefitsOutput connectOutput;
                try {
                    connectOutput = ConnectApi.LoyaltyConnect.getMemberBenefits(programMembers.get(0).Id);
                } catch (ConnectApi.ConnectApiException e) {
                    MemberBenefitsInfo benefitDetails = new MemberBenefitsInfo();
                    benefitDetails.isSuccess = false;
                    memberBenefitsInfo.add(benefitDetails);
                    output.put('memberBenefitsInfo', memberBenefitsInfo);
                    return output;
                }

                LoyaltyProgramMember member = programMembers.get(0);
                programName = member.Program.Name;
                List<String> benefitIds = new List<String>();
                if(!(connectOutput.memberBenefits).isEmpty()) {
                    for(ConnectApi.MemberBenefitOutput memberBenefit: connectOutput.memberBenefits) {
                        benefitIds.add(memberBenefit.benefitId);
                    }
                    List<Benefit> benefits;
                    benefitsCount = [SELECT Count() FROM Benefit WHERE Benefit.Id IN: benefitIds AND IsActive = true];
                    if(maxLimit != null && maxLimit > 0) {
                        benefits = [SELECT Name, ImageUrl, Description FROM Benefit WHERE Benefit.Id IN: benefitIds AND IsActive = true Order By Name ASC Limit :maxLimit];
                    }
                    else {
                        benefits = [SELECT Name, ImageUrl, Description FROM Benefit WHERE Benefit.Id IN: benefitIds AND IsActive = true];
                    }

                    for(Benefit benefit: benefits) {
                        MemberBenefitsInfo benefitDetails = new MemberBenefitsInfo();
                        benefitDetails.benefitName = benefit.Name;
                        benefitDetails.imageUrl = benefit.ImageUrl;
                        benefitDetails.benefitDescription = benefit.Description;
                        benefitDetails.isSuccess = true;
                        memberBenefitsInfo.add(benefitDetails);
                    }
                } else {
                    memberBenefitsExist = false;
                }
            } else {
                memberBenefitsExist = false;
            }
            output.put('memberBenefitsInfo', memberBenefitsInfo);
            output.put('memberBenefitExist', memberBenefitsExist);
            output.put('isSuccess', true);
            output.put('programName', programName);
            output.put('benefitsCount', benefitsCount);
            output.put('maxLimit', maxLimit);
            output.put('hasMore', (maxLimit != 0 && benefitsCount > maxLimit));
            String viewAllLink = (String)input.get('viewAllLink');
            if(viewAllLink != null && viewAllLink != '{Session.ViewAllLink}' && !String.isEmpty(viewAllLink)) {
                output.put('viewAllLink', viewAllLink);
            }
            return output;
        }
}
```

#### See Also

- [_Salesforce Help_: View Member Benefits Widget Template](https://help.salesforce.com/s/articleView?id=xcloud.widgets_benefits_view.htm&release=264.0.0&type=5 "The View Member Benefits widget template lets members view the tier benefits and personalized benefits that have been assigned to them. The widget displays benefits alphabetically based on the name of the benefit.")