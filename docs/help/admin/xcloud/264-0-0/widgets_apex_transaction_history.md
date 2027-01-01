---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ae728a4ceabeabcb9883d57ebe2ca32ea54cebaca309ecec87002c6bf2ffc3ba
title: Apex Class for the View Transaction History Widget Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/widgets_apex_transaction_history.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.widgets_apex_transaction_history.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0661a555366c53d37c506abb7878955588d9a7b0ebe0323766764b4bfbf6e262
description: Customize the View Transaction History widget template by adding to the widget, components, and data that aren’t available by default. For example, add a component that can be used by members to download their transaction receipts.
products:
  - Loyalty Management
release: "264"
---
# Apex Class for the View Transaction History Widget Template

Customize the View Transaction History widget template by adding to the widget, components, and data that aren’t available by default. For example, add a component that can be used by members to download their transaction receipts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Loyalty Management</td></tr></tbody></table>

```
global class WidgetTransactionHistory implements System.Callable {
    public Object call(String action, Map<String, Object> arguments) {
            Map<String, Object> input = (Map<String, Object>)arguments.get('input');
            Map<String, Object> output = (Map<String, Object>)arguments.get('output');
            Map<String, Object> options = (Map<String, Object>)arguments.get('options');
            if (action == 'getTransactionHistory') {
                return getTransactionHistory(input, output, options);
            }
            return null;
        }

    class TransactionHistoryOutput {
        String activity;
        Double pointsValue1;
        Double pointsValue2;
        String currency1;
        String currency2;
        String activityDate;
        boolean isSuccess;
        String errorMessage;
    }

    private Map<String, Object> getTransactionHistory(Map<String, Object> input, Map<String,Object> output, Map<String, Object> options) {
        Long startTimeInMillis = System.currentTimeMillis();
        String membershipNumber = (String)input.get('membershipNumber');
        String programName = (String)input.get('programName');
        String currency1 = (String)input.get('currency1');
        String currency2 = (String)input.get('currency2');
        String viewMode = (String)input.get('viewMode');
        Boolean isDefaultView;
        Integer viewLimit;
        String compactLimit = (String)input.get('compactModeLimit');
        String fullLimit = (String)input.get('fullModeLimit');
        String visibilityType = (String)input.get('visibilityType');
        String visibilityMap = (String)input.get('visibilityMap');
        List<TransactionHistoryOutput> tjOutputList = new List<TransactionHistoryOutput>();
        TransactionHistoryOutput tjOutError = new TransactionHistoryOutput();

        if(String.isEmpty(compactLimit) || String.isEmpty(fullLimit)) {
            tjOutError.isSuccess=false;
            tjOutError.errorMessage='empty limit found';
            tjOutputList.add(tjOutError);
            output.put('TransactionHistoryResponse', tjOutputList);
            output.put('programName', programName);
            return output;
        }

        Integer compactModeLimit = Integer.valueOf(compactLimit);
        Integer fullModeLimit = Integer.valueOf(fullLimit);

        if(viewMode == 'Compact') {
            isDefaultView = true;
            viewLimit = compactModeLimit;
        } else if(viewMode == 'Full'){
            isDefaultView = false;
            viewLimit = fullModeLimit;
        }

        String creditEventType = 'credit';
        String debitEventType = 'debit';

        if((isDefaultView && (viewLimit > 10 || viewLimit < 5)) || (!isDefaultView && (viewLimit > 300 || viewLimit < 10))) {
            tjOutError.isSuccess=false;
            tjOutError.errorMessage='Wrong view limit is set';
            tjOutputList.add(tjOutError);
            output.put('TransactionHistoryResponse', tjOutputList);
            output.put('programName', programName);
            return output;
        }

        if(String.isEmpty(membershipNumber) || String.isEmpty(programName) || String.isEmpty(currency1) || String.isEmpty(viewMode)) {
            if(!String.isEmpty(programName))
                tjOutError.isSuccess=false;
            tjOutError.errorMessage='Missing mandatory inputs - MembershipNumber, programName, Currency, viewMode';
            tjOutputList.add(tjOutError);
            output.put('TransactionHistoryResponse', tjOutputList);
            output.put('programName', programName);
            return output;
        }

        if(currency1 == currency2){
            tjOutError.isSuccess=false;
            tjOutError.errorMessage='Invalid input with same values';
            tjOutputList.add(tjOutError);
            output.put('TransactionHistoryResponse', tjOutputList);
            output.put('programName', programName);
            return output;
        }

        Set<String> currencies = new Set<String>();
        currencies.add(currency1);
        if(!String.isEmpty(currency2) && currency2 != null && currency2 != '{Session.SecondCurrency}' && currency2 != '{currency2}') {
            currencies.add(currency2);
        }

        if(visibilityType != null && visibilityMap != null && visibilityType != '{Session.VisibilityType}' && visibilityMap != '{Session.VisibilityMap}' && !String.isEmpty(visibilityType) && !String.isEmpty(visibilityMap)) {
            String decodedMap = EncodingUtil.base64Decode(visibilityMap).toString();
            Map<String, Object> attributes = (Map<String, Object>) JSON.deserializeUntyped(decodedMap);
            attributes.put('programName', programName);
            attributes.put('membershipNumber', membershipNumber);
        }
        else
            output.put('isVisible',true);

        List<LoyaltyProgramMember> programMembers = [SELECT Id From LoyaltyProgramMember WHERE MembershipNumber =: (String)input.get('membershipNumber') AND Program.Name =: (String)input.get('programName')];
        List<TransactionJournal> transactionJournals = [SELECT JournalType.Name, JournalSubType.Name, ActivityDate, (select EventType, Points, LoyaltyProgramCurrency.Name from TransactionJournalLedger where
                                                                                                                                                                                        LoyaltyProgramCurrency.Name IN :currencies) FROM TransactionJournal where LoyaltyProgram.Name=: programName AND
                                                        MemberId IN: programMembers AND STATUS IN('Processed', 'Cancelled') ORDER BY ActivityDate DESC limit : viewLimit];

        for(TransactionJournal tj : transactionJournals) {
            TransactionHistoryOutput tjOut = new TransactionHistoryOutput();
            if(String.isEmpty(tj.JournalSubTypeId))
                tjOut.Activity = tj.JournalType.Name;
            else
                tjOut.Activity = tj.JournalSubType.Name;

            Date activityDate = tj.ActivityDate.date();
            if (activityDate != null) {
                tjOut.ActivityDate = activityDate.format();
            } else {
                tjOut.ActivityDate = null;
            }

            Double points1 = 0;
            Double points2 = 0;
            for(Integer i = 0 ; i < tj.TransactionJournalLedger.size(); i++) {
                if(tj.TransactionJournalLedger.get(i).EventType == 'Credit') {
                    if(tj.TransactionJournalLedger.get(i).LoyaltyProgramCurrency.Name == currency1)
                        points1 = points1 + tj.TransactionJournalLedger.get(i).Points;
                    else if(!String.isEmpty(currency2) && (tj.TransactionJournalLedger.get(i).LoyaltyProgramCurrency.Name == currency2) && currency2 != null && currency2 != '{Session.SecondCurrency}' && currency2 != '{currency2}')
                        points2 = points2 + tj.TransactionJournalLedger.get(i).Points;
                }
                else  if(tj.TransactionJournalLedger.get(i).EventType == 'Debit') {
                    if(tj.TransactionJournalLedger.get(i).LoyaltyProgramCurrency.Name == currency1)
                        points1 = points1 - tj.TransactionJournalLedger.get(i).Points;
                    else if(!String.isEmpty(currency2) && (tj.TransactionJournalLedger.get(i).LoyaltyProgramCurrency.Name == currency2) && currency2 != null && currency2 != '{Session.SecondCurrency}' && currency2 != '{currency2}')
                        points2 = points2 - tj.TransactionJournalLedger.get(i).Points;
                }
            }

            tjOut.pointsValue1 = points1;
            tjOut.currency1 = currency1;

            if(!String.isEmpty(currency2) && currency2 != null && currency2 != '{Session.SecondCurrency}' && currency2 != '{currency2}' )
                tjOut.pointsValue2 = points2;
                tjOut.currency2 = currency2;

            tjOut.isSuccess=true;
            tjOutputList.add(tjOut);
        }

        if(!(currency2 == null || currency2 == '{Session.SecondCurrency}' || currency2 == '{currency2}' || String.isEmpty(currency2))) {
            output.put('currency2', currency2);
        }
        output.put('isSuccess', true);
        output.put('currency1', currency1);
        output.put('TransactionHistoryResponse', tjOutputList);
        output.put('recordCount', tjOutputList.size());
        output.put('programName', programName);
        output.put('membershipNumber', membershipNumber);
        output.put('viewMode', viewMode);
        output.put('compactLimit', compactLimit);
        output.put('fullLimit', fullLimit);
        return output;
    }
}
```

#### See Also

- [_Salesforce Help_: View Transaction Journal History Widget Template](https://help.salesforce.com/s/articleView?id=xcloud.widgets_transaction_history.htm&release=264.0.0&type=5 "The View Transaction History widget shows members the most recent transactions. The widget provides the flexibility to show members a set of transactions in the compact view. Members can expand the widget to view more of their recent transactions.")