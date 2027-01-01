---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f38f9240330f60cf9f8cd2753d6cc48a0494467810509f4b462bfcb8b14b495e
title: Apex Class for the View Active Vouchers Widget Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/widgets_apex_vouchers_view.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.widgets_apex_vouchers_view.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 963c8db28601f4d3a70637309f44b9a45f9eab4687b5f401b69804e64e200db4
description: Customize the View Active Vouchers widget template by adding to the widget, components, and data that aren’t available by default. For example, add icons for each voucher.
products:
  - Loyalty Management
release: "264"
---
# Apex Class for the View Active Vouchers Widget Template

Customize the View Active Vouchers widget template by adding to the widget, components, and data that aren’t available by default. For example, add icons for each voucher.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Loyalty Management</td></tr></tbody></table>

```
global class WidgetMemberVouchers implements System.Callable {
    public Object call(String action, Map<String, Object> arguments) {
            Map<String, Object> input = (Map<String, Object>)arguments.get('input');
            Map<String, Object> output = (Map<String, Object>)arguments.get('output');
            Map<String, Object> options = (Map<String, Object>)arguments.get('options');
            if (action == 'getMemberVouchersInfo') {
                return getMemberVouchersInfo(input, output, options);
            }
            return null;
        }

        class MemberVouchersInfo {
            String voucherName;
            String voucherCode;
            String voucherExpirationDate;
            String voucherDescription;
        }

         private Map<String, Object> getMemberVouchersInfo(Map<String, Object> input, Map<String, Object> output, Map<String, Object> options) {
            Long startTimeInMillis = System.currentTimeMillis();
            Boolean memberVouchersExist = false;

            String pgName= (String)input.get('programName');
            if(pgName == null || (String.isEmpty(pgName)) || pgName == '{Session.ProgramName}'){
                output.put('programName', null);
                return output;
            }

            String visibilityType = (String)input.get('visibilityType');
            String visibilityMap = (String)input.get('visibilityMap');
            List<LoyaltyProgramMember> programMembers = [SELECT Id, Program.Name From LoyaltyProgramMember WHERE MembershipNumber =: (String)input.get('membershipNumber') AND Program.Name =: (String)input.get('programName')];
            if(visibilityType != null && visibilityMap != null && visibilityType != '{Session.VisibilityType}' && visibilityMap != '{Session.VisibilityMap}' && !String.isEmpty(visibilityType) && !String.isEmpty(visibilityMap)) {
                String programName = (String)input.get('programName');
                String membershipNumber = (String)input.get('membershipNumber');
                String decodedMap = EncodingUtil.base64Decode(visibilityMap).toString();
                Map<String, Object> attributes = (Map<String, Object>) JSON.deserializeUntyped(decodedMap);
                attributes.put('programName', programName);
                attributes.put('membershipNumber', membershipNumber);
            }
            else
                output.put('isVisible', true);

            List<MemberVouchersInfo> memberVouchersInfo = new List<MemberVouchersInfo>();
            String maxLimitString= (String)input.get('maxLimit');
            Integer maxLimit = maxLimitString != null && maxLimitString.isNumeric() ? Integer.valueOf(maxLimitString) : 0;
            Integer voucherCount = 0;
            if (!programMembers.isEmpty()) {
                LoyaltyProgramMember member = programMembers.get(0);
                pgName = member.Program.Name;
                voucherCount = [Select Count() FROM Voucher WHERE LoyaltyProgramMember.Id =: member.Id AND Status = 'Issued' AND VoucherDefinition.IsActive = true];
                List<Voucher> vouchers;
                if(maxLimit != null && maxLimit > 0){
                    vouchers = [ Select VoucherDefinition.Name, VoucherCode, ExpirationDate, VoucherDefinition.Description FROM Voucher WHERE LoyaltyProgramMember.Id =: member.Id AND Status = 'Issued' AND VoucherDefinition.IsActive = true Order By ExpirationDate ASC Limit :maxLimit ];
                }
                else {
                    vouchers = [ Select VoucherDefinition.Name, VoucherCode, ExpirationDate, VoucherDefinition.Description FROM Voucher WHERE LoyaltyProgramMember.Id =: member.Id AND Status = 'Issued' AND VoucherDefinition.IsActive = true Order By ExpirationDate ASC ];
                }
                if(!vouchers.isEmpty()) {
                    for(Voucher voucher: vouchers) {
                        MemberVouchersInfo voucherDetails = new MemberVouchersInfo();
                        voucherDetails.voucherName = voucher.VoucherDefinition.Name;
                        voucherDetails.voucherCode = voucher.VoucherCode;
                        voucherDetails.voucherExpirationDate = DateTime.newInstance(voucher.ExpirationDate.year(), voucher.ExpirationDate.month(), voucher.ExpirationDate.day()).date().format();
                        voucherDetails.voucherDescription = voucher.VoucherDefinition.Description != null ? voucher.VoucherDefinition.Description : '';
                        memberVouchersInfo.add(voucherDetails);
                        memberVouchersExist = true;
                    }
                }else {
                    memberVouchersExist = false;
                }
             } else {
                 memberVouchersExist = false;
             }
            output.put('programName', pgName);
            output.put('memberVouchersExist', memberVouchersExist);
            output.put('memberVouchersInfo', memberVouchersInfo);
            output.put('voucherCount', voucherCount);
            output.put('maxLimit', maxLimit);
            output.put('hasMore', (maxLimit != 0 && voucherCount > maxLimit));
            String viewAllLink = (String)input.get('viewAllLink');
            if(viewAllLink != null && viewAllLink != '{Session.ViewAllLink}' && !String.isEmpty(viewAllLink)) {
                output.put('viewAllLink', viewAllLink);
            }
            return output;
        }
}
```

#### See Also

- [_Salesforce Help_: View Active Vouchers Widget Template](https://help.salesforce.com/s/articleView?id=xcloud.widgets_voucher_view.htm&release=264.0.0&type=5 "The View Active Vouchers widget template lets members see the vouchers that they can redeem. Members can also view the name, description, expiration date, and code of their redeemable voucher. The widget also enables members to copy the code of the widget. The widget doesn’t show expired vouchers and the vouchers that members have already redeemed. The widget displays vouchers based on their expiration date, with the voucher with the nearest expiration date listed first.")