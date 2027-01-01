---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6825b2f09c7cedfd2c82533457cd3f268a7c3166b3cae05a7d351e8325dfd1e6
title: Apex Class for the Refer Friends Widget Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/widgets_apex_friend_refer.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.widgets_apex_friend_refer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2bdca9e39f74875aa77724dc1d487dd39eacc36b927590aaa012d1a0444462bf
description: Customize the Refer Friends widget template by adding to the widget, components, and data that aren’t available by default. For example, add a state that shows the member’s five most recent referrals.
products:
  - Loyalty Management
release: "264"
---
# Apex Class for the Refer Friends Widget Template

Customize the Refer Friends widget template by adding to the widget, components, and data that aren’t available by default. For example, add a state that shows the member’s five most recent referrals.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Loyalty Management</td></tr></tbody></table>

```
global class WidgetReferMember implements System.Callable {
    global Object call(String action, Map<String, Object> arguments) {
        Map<String, Object> input = (Map<String, Object>)arguments.get('input');
        Map<String, Object> output = (Map<String, Object>)arguments.get('output');
        Map<String, Object> options = (Map<String, Object>)arguments.get('options');
        if (action == 'getMemberReferralCode') {
            return getMemberReferralCode(input, output, options);
        }
        return null;
    }

    class MemberReferralCode {
        String referralCode;
        Boolean success;
        String programName;
        boolean isVisible;
        String url;
        String urlTruncated;
    }

    private Map<String, Object> getMemberReferralCode(Map<String, Object> input, Map<String, Object> output, Map<String, Object> options) {
        Long startTimeInMillis = System.currentTimeMillis();
        String visibilityType = (String)input.get('visibilityType');
        String visibilityMap = (String)input.get('visibilityMap');
        List<LoyaltyProgramMember> programMembers = [SELECT ReferralCode, Program.Name From LoyaltyProgramMember WHERE MembershipNumber =: (String)input.get('membershipNumber') AND Program.Name =: (String)input.get('programName')];
        MemberReferralCode referralCodeDetails = new MemberReferralCode();
        if(visibilityType != null && visibilityMap != null && visibilityType != '{Session.VisibilityType}' && visibilityMap != '{Session.VisibilityMap}' && !String.isEmpty(visibilityType) && !String.isEmpty(visibilityMap)) {
            String programName = (String)input.get('programName');
            String membershipNumber = (String)input.get('membershipNumber');
            String decodedMap = EncodingUtil.base64Decode(visibilityMap).toString();
            Map<String, Object> attributes = (Map<String, Object>) JSON.deserializeUntyped(decodedMap);
            attributes.put('programName', programName);
            attributes.put('membershipNumber', membershipNumber);
        }
        else
            referralCodeDetails.isVisible = true;

        if (!programMembers.isEmpty()) {
            LoyaltyProgramMember member = programMembers.get(0);
            referralCodeDetails.success = true;
            referralCodeDetails.referralCode = member.ReferralCode;
            referralCodeDetails.programName = (String)input.get('programName');
            String url = (String)input.get('url');
            if (url != null && !String.isEmpty(url) && url != '{Session.Url}') {
                String urlTruncated = url;
                referralCodeDetails.url = url;
                Integer maxSize = 25;
                if(url.length() > maxSize ){
                    urlTruncated = url.substring(0, maxSize) + '...';
                }
                referralCodeDetails.urlTruncated = urlTruncated;
            }
        } else {
            referralCodeDetails.success = false;
        }
        output.put('referralCodeDetails', referralCodeDetails);
        String iconOneLink = (String)input.get('iconOneLink');
        if(iconOneLink != null && iconOneLink != '{iconOneLink}' && iconOneLink != '{Session.iconOneLink}' && !String.isEmpty(iconOneLink)) {
            output.put('iconOneLink', iconOneLink);
        }
        String iconTwoLink = (String)input.get('iconTwoLink');
        if(iconTwoLink != null && iconTwoLink != '{iconTwoLink}' && iconTwoLink != '{Session.iconTwoLink}' && !String.isEmpty(iconTwoLink)) {
            output.put('iconTwoLink', iconTwoLink);
        }
        String iconThreeLink = (String)input.get('iconThreeLink');
        if(iconThreeLink != null && iconThreeLink != '{iconThreeLink}' && iconThreeLink != '{Session.iconThreeLink}' && !String.isEmpty(iconThreeLink)) {
            output.put('iconThreeLink', iconThreeLink);
        }
        String iconFourLink = (String)input.get('iconFourLink');
        if(iconFourLink != null && iconFourLink != '{iconFourLink}' && iconFourLink != '{Session.iconFourLink}' && !String.isEmpty(iconFourLink)) {
            output.put('iconFourLink', iconFourLink);
        }
        String iconFiveLink = (String)input.get('iconFiveLink');
        if(iconFiveLink != null && iconFiveLink != '{iconFiveLink}' && iconFiveLink != '{Session.iconFiveLink}' && !String.isEmpty(iconFiveLink)) {
            output.put('iconFiveLink', iconFiveLink);
        }
        return output;
    }
}
```

#### See Also

- [_Salesforce Help_: Refer Friends Widget Template](https://help.salesforce.com/s/articleView?id=xcloud.widgets_refer_friends.htm&release=264.0.0&type=5 "Members can use the Refer Friends widget template to refer their friends and family to join the loyalty program. The widget lets members share their referral code across their social media accounts.")