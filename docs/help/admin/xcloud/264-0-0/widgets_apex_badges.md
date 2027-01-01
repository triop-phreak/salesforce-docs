---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 197ec5aa7e3a765c4be584464d485aad469913b4a077c02989e647c403caad5b
title: Apex Class for the View Member Badges Widget Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/widgets_apex_badges.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.widgets_apex_badges.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 266afa271c8c51388bc23ec46d15c4941898dc328c49d23ac616e022b20a7d2f
description: Customize the View Member Badges widget template by adding to the widget, components, and data that aren’t available by default. For example, customize the widget to show the three badges that the member is close to achieving based on their activity.
products:
  - Loyalty Management
release: "264"
---
# Apex Class for the View Member Badges Widget Template

Customize the View Member Badges widget template by adding to the widget, components, and data that aren’t available by default. For example, customize the widget to show the three badges that the member is close to achieving based on their activity.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Loyalty Management</td></tr></tbody></table>

```
global class WidgetMemberBadges implements System.Callable {
    global Object call(String action, Map<String, Object> arguments) {
        Map<String, Object> input = (Map<String, Object>)arguments.get('input');
        Map<String, Object> output = (Map<String, Object>)arguments.get('output');
        Map<String, Object> options = (Map<String, Object>)arguments.get('options');
        if (action == 'getMemberBadgeInfo') {
            return getMemberBadgeInfo(input, output, options);
        }
        return null;
    }

    class MemberBadgeInfo {
        String badgeName;
        String imageUrl;
        String badgeDescription;
    }

    private Map<String, Object> getMemberBadgeInfo(Map<String, Object> input, Map<String, Object> output, Map<String, Object> options) {
        Long startTimeInMillis = System.currentTimeMillis();
        Boolean memberBadgesExist = true;
        String pgName;
        List<LoyaltyProgramMember> programMembers = [SELECT Id, Program.Name From LoyaltyProgramMember WHERE MembershipNumber =: (String)input.get('membershipNumber') AND Program.Name =: (String)input.get('programName')];
        List<MemberBadgeInfo> memberBadgesInfo = new List<MemberBadgeInfo>();
        Integer badgesCount = 0;
        String maxLimitString= (String)input.get ('maxLimit');
        Integer maxLimit = maxLimitString != null && maxLimitString.isNumeric() ? Integer.valueOf(maxLimitString) : 0;
        if (!programMembers.isEmpty()) {
            LoyaltyProgramMember member = programMembers.get(0);
            pgName = member.Program.Name;
            badgesCount = [ Select Count() FROM LoyaltyProgramMemberBadge WHERE LoyaltyProgramMember.Id =: member.Id AND Status = 'Active' ];
            List<LoyaltyProgramMemberBadge> memberBadges;
            if(maxLimit != null && maxLimit > 0) {
                memberBadges= [ Select LoyaltyProgramBadge.ImageUrl, LoyaltyProgramBadge.Description, LoyaltyProgramBadge.Name, Status FROM LoyaltyProgramMemberBadge WHERE LoyaltyProgramMember.Id =: member.Id AND Status = 'Active' ORDER BY StartDate DESC NULLS FIRST Limit :maxLimit ];
            }
            else{
                memberBadges= [ Select LoyaltyProgramBadge.ImageUrl, LoyaltyProgramBadge.Description, LoyaltyProgramBadge.Name, Status FROM LoyaltyProgramMemberBadge WHERE LoyaltyProgramMember.Id =: member.Id AND Status = 'Active' ORDER BY StartDate DESC NULLS FIRST ];
            }
            if(!memberBadges.isEmpty()) {
                for(LoyaltyProgramMemberBadge memberBadge: memberBadges) {
                    MemberBadgeInfo badgeDetails = new MemberBadgeInfo();
                    badgeDetails.badgeName = memberBadge.LoyaltyProgramBadge.Name;
                    badgeDetails.imageUrl = memberBadge.LoyaltyProgramBadge.ImageUrl;
                    badgeDetails.badgeDescription = memberBadge.LoyaltyProgramBadge.Description;
                    memberBadgesInfo.add(badgeDetails);
                }
            } else {
                memberBadgesExist = false;
            }
        } else {
            memberBadgesExist = false;
        }
        output.put('memberBadgesInfo', memberBadgesInfo);
        output.put('memberBadgesExist', memberBadgesExist);
        output.put('programName', pgName);
        output.put('badgesCount', badgesCount);
        output.put('maxLimit', maxLimit);
        output.put('hasMore', (maxLimit != 0 && badgesCount > maxLimit));
        String viewAllLink = (String)input.get('viewAllLink');
        if(viewAllLink != null && viewAllLink != '{Session.ViewAllLink}' && !String.isEmpty(viewAllLink)) {
            output.put('viewAllLink', viewAllLink);
        }
        return output;
    }
}
```

#### See Also

- [_Salesforce Help_: View Member Badges Widget Template](https://help.salesforce.com/s/articleView?id=xcloud.widgets_badges_view.htm&release=264.0.0&type=5 "The View Member Badges widget template lets members view the badges currently assigned to them. The widget displays badges based on their start date, with the badge with the nearest start date listed first.")