---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f7ff716c1db2e7f5f53cbb78314db9c5c4265899a36676460060c5518064f0d3
title: Apex Class for the View Member Profile Widget Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/widgets_apex_member_profile.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.widgets_apex_member_profile.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fa85a1c505e216ff0a5a4445e0694e29d0116be199072341986c7386d80db13b
description: Customize the View Member Profile widget template by adding to the widget, components, and data that aren’t available by default. For example, add an icon that shows the member’s profile picture on the widget.
products:
  - Loyalty Management
release: "264"
---
# Apex Class for the View Member Profile Widget Template

Customize the View Member Profile widget template by adding to the widget, components, and data that aren’t available by default. For example, add an icon that shows the member’s profile picture on the widget.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Loyalty Management</td></tr></tbody></table>

```
global class WidgetMemberProfile implements System.Callable {
    public Object call(String action, Map<String, Object> arguments) {
        Map<String, Object> input = (Map<String, Object>)arguments.get('input');
        Map<String, Object> output = (Map<String, Object>)arguments.get('output');
        Map<String, Object> options = (Map<String, Object>)arguments.get('options');
        if (action == 'getMemberProfileData') {
            return getMemberProfileData(input, output, options);
        }
        return null;
    }

    class MemberDetails {
        String memberFirstName;
        String memberLastName;
        String membershipNumber;
        String memberTierName;
        String memberCurrencyOneName;
        String memberCurrencyOnePointBalance;
        String memberCurrencyTwoName;
        String memberCurrencyTwoPointBalance;
        boolean success;
        String message;
        boolean isVisible;
    }

    private Map<String, Object> getMemberProfileData(Map<String, Object> input, Map<String, Object> output, Map<String, Object> options) {
        Long startTimeInMillis = System.currentTimeMillis();
        MemberDetails memberDetails = new MemberDetails();

        ConnectApi.MemberDetailsOutput connectOutput;
        try {
            connectOutput = ConnectApi.LoyaltyManagementConnect.getMemberProfileUsingMembershipNumber(
                    (String)input.get('programName'), (String)input.get('membershipNumber'), null);
        } catch (ConnectApi.ConnectApiException e) {
            memberDetails.success = false;
            output.put('memberDetails', memberDetails);
            return output;
        }
        List<LoyaltyTierGroup> tierGroups = [SELECT Id FROM LoyaltyTierGroup WHERE Name =: (String)input.get('tierGroup')];
        if (tierGroups.isEmpty()) {
            memberDetails.success = false;
            output.put('memberDetails', memberDetails);
            return output;
        }
        String memberTierGroupId = tierGroups.get(0).Id;
        for (ConnectApi.MemberTierOutput currentTier : connectOutput.memberTiers) {
            if (currentTier.tierGroupId == memberTierGroupId) {
                memberDetails.memberTierName = currentTier.loyaltyMemberTierName;
                break;
            }
        }
        if (memberDetails.memberTierName == null) {
            memberDetails.success = false;
            output.put('memberDetails', memberDetails);
            return output;
        }
        memberDetails.success = true;
        memberDetails.memberFirstName = connectOutput.associatedContact.firstName != null ? connectOutput.associatedContact.firstName : '';
        memberDetails.memberLastName = connectOutput.associatedContact.lastName;
        memberDetails.membershipNumber = connectOutput.membershipNumber;
        
        String currencyName1 = (String)input.get('memberCurrencyOne');
        String currencyName2 = (String)input.get('memberCurrencyTwo');
        for (ConnectApi.MemberCurrencyOutput currentCurrency : connectOutput.memberCurrencies) {
            if (currentCurrency.loyaltyMemberCurrencyName == currencyName1) {
                memberDetails.memberCurrencyOneName = currentCurrency.loyaltyMemberCurrencyName;
                memberDetails.memberCurrencyOnePointBalance = currentCurrency.pointsBalance.format();
            }
            if (currentCurrency.loyaltyMemberCurrencyName == currencyName2) {
                memberDetails.memberCurrencyTwoName = currentCurrency.loyaltyMemberCurrencyName;
                memberDetails.memberCurrencyTwoPointBalance = currentCurrency.pointsBalance.format();
            }
        }
        if (memberDetails.memberCurrencyOneName == null && memberDetails.memberCurrencyTwoName != null) {
            memberDetails.memberCurrencyOneName = memberDetails.memberCurrencyTwoName;
            memberDetails.memberCurrencyOnePointBalance = memberDetails.memberCurrencyTwoPointBalance;
            memberDetails.memberCurrencyTwoName = null;
            memberDetails.memberCurrencyTwoPointBalance = null;
        }
        output.put('memberDetails', memberDetails);
        return output;
    }
}
```

#### See Also

- [_Salesforce Help_: View Member Profile Widget Template](https://help.salesforce.com/s/articleView?id=xcloud.widgets_member_profile.htm&release=264.0.0&type=5 "The View Member Profile widget template lets members view their current points balance, their current tier, and their membership number. The widget also consists of a logo that you can replace with your company logo or your loyalty program’s logo.")