---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1dddda9af275a21e0004ce963b99a477268d68c9ee9f61fba5712854a643b837
title: Apex Class for the Remind About Expiring Points Widget Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/widgets_apex_points_expire.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.widgets_apex_points_expire.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b9deb85c279d404e6a8a0a7aa876b0d7e076d8226453ebb03a618cfc95c3b631
description: Customize the Remind About Expiring Points widget template by adding to the widget, components, and data that aren’t available by default. For example, add merge field that also shows the member’s current points balance.
products:
  - Loyalty Management
release: "264"
---
# Apex Class for the Remind About Expiring Points Widget Template

Customize the Remind About Expiring Points widget template by adding to the widget, components, and data that aren’t available by default. For example, add merge field that also shows the member’s current points balance.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Loyalty Management</td></tr></tbody></table>

```
global class WidgetPointsExpiration implements System.Callable {
    public Object call(String action, Map<String, Object> arguments) {
        Map<String, Object> input = (Map<String, Object>)arguments.get('input');
        Map<String, Object> output = (Map<String, Object>)arguments.get('output');
        Map<String, Object> options = (Map<String, Object>)arguments.get('options');
        if (action == 'getMemberPointsExpirationDetails') {
            return getMemberPointsExpirationDetails(input, output, options);
        }
        return null;
    }

    class MemberPointsExpirationDetails {
        String memberName;
        String pointsExpirationDate;
        String exploreFurtherUrl;
        Double pointsBalance;
        boolean success;
        boolean isVisible;
    }

    private Map<String, Object> getMemberPointsExpirationDetails(Map<String, Object> input, Map<String, Object> output, Map<String, Object> options) {
        Long startTimeInMillis = System.currentTimeMillis();
        String visibilityType = (String)input.get('visibilityType');
        String visibilityMap = (String)input.get('visibilityMap');
        MemberPointsExpirationDetails memberPointsExpirationDetails = new MemberPointsExpirationDetails();
        if(visibilityType != null && visibilityMap != null && visibilityType != '{Session.VisibilityType}' && visibilityMap != '{Session.VisibilityMap}' && !String.isEmpty(visibilityType) && !String.isEmpty(visibilityMap)) {
            String programName = (String)input.get('programName');
            String membershipNumber = (String)input.get('membershipNumber');
            String decodedMap = EncodingUtil.base64Decode(visibilityMap).toString();
            Map<String, Object> attributes = (Map<String, Object>) JSON.deserializeUntyped(decodedMap);
            attributes.put('programName', programName);
            attributes.put('membershipNumber', membershipNumber);
        }
        else
            memberPointsExpirationDetails.isVisible = true;

        List<LoyaltyProgramMember> programMembers = [SELECT LoyaltyProgramMember.contact.FirstName, LoyaltyProgramMember.contact.LastName, Id From LoyaltyProgramMember WHERE MembershipNumber =: (String)input.get('membershipNumber') AND Program.Name =: (String)input.get('programName')];
        if (!programMembers.isEmpty() && Schema.describeSObjects(new String[]{ 'LoyaltyAggrPointExprLedger' })[0].isAccessible()) {
            List<LoyaltyAggrPointExprLedger> pointsExpirationDetails= [SELECT ExpirationPoints, ExpirationDate from LoyaltyAggrPointExprLedger WHERE LoyaltyProgramMemberId =: programMembers.get(0).Id AND ExpirationDate >= TODAY ORDER BY ExpirationDate ASC NULLS LAST LIMIT 1];
            if (!pointsExpirationDetails.isEmpty()) {
                memberPointsExpirationDetails.success = true;

                LoyaltyProgramMember member = programMembers.get(0);
                if(member.contact.FirstName != null){
                    memberPointsExpirationDetails.memberName = member.contact.FirstName + ' ' + member.contact.LastName;
                } else {
                    memberPointsExpirationDetails.memberName = member.contact.LastName;
                }

                String exploreFurtherUrl = (String)input.get('exploreFurtherUrl');
                memberPointsExpirationDetails.exploreFurtherUrl = isEmpty(exploreFurtherUrl) ? null : exploreFurtherUrl;

                DateTime todaysDate = System.now();
                DateTime thresholdDate = todaysDate.addDays(Integer.valueOf(input.get('thresholdDays')));
                LoyaltyAggrPointExprLedger ledgerDetails = pointsExpirationDetails.get(0);
                memberPointsExpirationDetails.pointsBalance = ledgerDetails.ExpirationPoints;
                if (ledgerDetails.ExpirationDate != null && ledgerDetails.ExpirationDate < thresholdDate) {
                    String dateSuffix = getDayNumberSuffix(ledgerDetails.ExpirationDate.day());
                    String requiredFormat = 'dd' + '\'' + dateSuffix +'\'' + ' ' + 'MMMMMM' + ',' +  ' yyyy';
                    memberPointsExpirationDetails.pointsExpirationDate = DateTime.newInstance(ledgerDetails.ExpirationDate.year(), ledgerDetails.ExpirationDate.month(), ledgerDetails.ExpirationDate.day()).format(requiredFormat);
                } else {
                    memberPointsExpirationDetails.pointsExpirationDate = null;
                    }
        	} else {
            	memberPointsExpirationDetails.success = true;
        	}
        } else {
            memberPointsExpirationDetails.success = false;
        }
        output.put('memberPointsExpirationDetails', memberPointsExpirationDetails);

        return output;
    }

    private String getDayNumberSuffix(Integer day) {
        if (day >= 11 && day <= 13) {
            return 'th';
        }
        switch on math.mod(day,10) {
        when 1 {
            return 'st';
            }
        when 2 {
            return 'nd';
            }
        when 3 {
            return 'rd';
            }
        when else {
            return 'th';
            }
        }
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

- [_Salesforce Help_: Remind Members About Expiring Points Widget Template](https://help.salesforce.com/s/articleView?id=xcloud.widgets_expiring_points.htm&release=264.0.0&type=5 "The Remind About Expiring Points widget template lets members view the number of points about to expire and the date that the points are set to expire on. The widget shows members the points set to expire for their non-qualifying currency. If a loyalty program has two non-qualifying currencies, then the expiring points of the primary currency are shown.")