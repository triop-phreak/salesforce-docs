---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6efd23ddfddac3ee4ab48c0999a28e1179921497e165d24c2df2f39ef3c3e34d
title: Create an Apex Class to Identify Incomes of Removed Household Members
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_create_TransformIncomeRecords_class.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_create_TransformIncomeRecords_class.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9c28f2bfd7ea58f3f2cdfeae46cb3a6095f7c06bcf66d0f487c43e853c71d8f5
description: When recertifying for a benefit or reporting a change of circumstances, if constituents remove members from their household, the incomes of the removed members must be omitted from the household income. The TransformIncomeRecords Apex class finds and flags the incomes of removed members in the household income details that the applicant previously declared. The UpdateHouseholdIncomeList Integration Procedure calls the Apex class and uses the flags to create a list of incomes of existing members and a list of incomes of removed members. The guided flow shows the two lists to the applicant so that they can review the information.
products:
  - Public Sector
release: "264"
---
# Create an Apex Class to Identify Incomes of Removed Household Members

When recertifying for a benefit or reporting a change of circumstances, if constituents remove members from their household, the incomes of the removed members must be omitted from the household income. The TransformIncomeRecords Apex class finds and flags the incomes of removed members in the household income details that the applicant previously declared. The UpdateHouseholdIncomeList Integration Procedure calls the Apex class and uses the flags to create a list of incomes of existing members and a list of incomes of removed members. The guided flow shows the two lists to the applicant so that they can review the information.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d45752e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45752e63 ">To create an Apex class:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45752e63 ">Author Apex</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Apex, and then select Apex Classes.
2. Click **New**.
3. Paste this class definition into the text box.
    
    ```
    global with sharing class TransformIncomeRecords implements Callable {
        
        /*
        * @description      : In a JSON object that has the incomes of all household members, finds and flags incomes of removed members. The flag helps display a list of incomes of existing members and a list of incomes of removed members to the applicant.
        * @return output    : Object containing updated member income details
        */
        global Object call(String action, Map<String, Object> args) {
            Map<String, Object> input = (Map<String, Object>)args.get('input');
            Map<String, Object> output = (Map<String, Object>)args.get('output');
            
            Object incomeDetailsObj = input.get('PSS_BM_v5_HouseholdIncomeDetails');
            // Null check for Household Income
            if(incomeDetailsObj == null || incomeDetailsObj instanceof String) {
                return output.put('PSS_BM_v5_HouseholdIncomeDetails', incomeDetailsObj);
            }
            
            List<Object> incomedetails = new List<Object>();
            
            if(String.valueOf(incomeDetailsObj).substring(0, 1).equals('{')) {
                incomedetails.add(incomeDetailsObj);
            } else {
                incomeDetails = (List<Object>)(input.get('PSS_BM_v5_HouseholdIncomeDetails'));
            }
            
            Object memberListObj = input.get('MemberList');
            // Null check for Household Member List
            if(memberListObj == null || memberListObj instanceof String) {
                return output.put('PSS_BM_v5_HouseholdIncomeDetails', incomedetails);
            }
            
            List<Object> memberList = new List<Object>();
            
            if(String.valueOf(memberListObj).substring(0, 1).equals('{')) {
                memberList.add(memberListObj);
            } else {
                memberList = (List<Object>)(input.get('MemberList'));
            }
                
            List<Object> result = new List<Object>();
            
            // To store name list of removed household members 
            Set<String> removedMembers = new Set<String>();
            
            // Removed household members have AQ 'PSS_BM_v5_MemberSectionAction' set to Remove member, 
            // add those member names to removed member list
            for(Object member : memberList) {
                Map<String,Object> memberDetails = (Map<String, Object>) member;
                if(memberDetails.containsKey('PSS_BM_v5_MemberSectionAction') && memberDetails.get('PSS_BM_v5_MemberSectionAction').equals('Remove member')) {
                    removedMembers.add((String) memberDetails.get('PSS_BM_v5_HouseholdMemberName'));
                }
            }
            
            // Insert removed income flag to income details of removed members
            for(Object income : incomedetails) {
                insertIncomeRemovedFlag(result, income, removedMembers);
            }                
            
            return output.put('PSS_BM_v5_HouseholdIncomeDetails', result);
        }
    
        /*
        * @description          : Inserts the MemberRemoved flag in income details object for removed household members
        * @param result         : Updated Income Details List
        * @param income         : Income detail object
        * @param removedMembers : List of names of removed members
        * @return void
        */
        global void insertIncomeRemovedFlag(List<Object> result, Object income, Set<String> removedMembers) {
            Map<String,Object> incomeDetails = (Map<String, Object>)income;
            String name = (String) incomeDetails.get('PSS_BM_v5_ExistingIncomeHouseholdMemberName');
            if(removedMembers.contains(name)) {
                // Insert MemberRemoved flag
                incomeDetails.put('MemberRemoved', 'Yes');
            }
            result.add(incomeDetails);
        }
          
    }
    ```
4. Save your changes.