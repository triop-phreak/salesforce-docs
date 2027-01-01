---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b02af322c2abb846b78520e255102ba727b10fcd065c1bf0033e7589fade110d
title: InterfaceApplicationScreening
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_interfaceapplicationscreening_654678.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_interfaceapplicationscreening_654678.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ae2f84ea266bea16c02124f0ee0f66c40c01cd6c050cf8dfc7bd70b205001525
description: Screen applications in Vlocity Government.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# InterfaceApplicationScreening

Screen applications in Vlocity Government.

**Type**

Strongly typed

**Triggered When**

Clicking the **Screen** button on the Application object triggers the InterfaceApplicationScreening.

**Called In**

The ScreenApplication class calls InterfaceApplicationScreening.

**Signature**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d385686e77">
            <p style="margin-bottom:0;">Access</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d385686e83">
            <p style="margin-bottom:0;">Signature</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d385686e77 ">
            <p style="margin-bottom:0;">global</p>
          </td>

          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d385686e83 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">Screen (Id ApplicationId)</code></pre>
          </td>

        </tr>
      </tbody>
    </table>

**Default Implementation**

None

**Other Implementations**

ApplicationScreeningBaseImplApplicationScreeningBaseImpl

**Input Parameters**

ApplicationId

Required

Type: Id

Application record ID

**Sample Implementation**

```
global with sharing virtual class ApplicationScreeningBaseImpl implements InterfaceApplicationScreening
{
   global String sAppContent;
   global String error = 'OK';
   global String errorSum = 'OK';
   global String GetError()
   {
      return error;
   }
   global virtual Object Screen(Id appId)
   {
      List<Boolean> result = new List<Boolean>();
      // loop through the Rules and Rule Propertities defined for this Application Type
      try
      {
         List<Application__c> appList = [SELECT Content__c, Type__c, ScreeningResult__c, Summary__c FROM Application__c WHERE Id=:appId LIMIT 1];
         if(appList != null && appList.size() > 0)
         {
            String sAppType = (String)appList[0].Type__c;
         sAppContent = (String)appList[0].Content__c;
         if(sAppType != null && (!sAppType.equals('')) && sAppContent != null && (!sAppContent.equals('')))
         {
            String sExistingScreeningResult = (String)appList[0].ScreeningResult__c;
            if(sExistingScreeningResult == null)
               sExistingScreeningResult = '';
            String sExistingSummary = (String)appList[0].Summary__c;
            if(sExistingSummary == null)
               sExistingSummary = '';
            Datetime now = Datetime.now();
            String sNow = now.format('M/d/yyyy h:mm a zzz');
S            tring sScreeningResult = '';
            String sSummary = '';
            if(!sExistingScreeningResult.equals(''))
               sScreeningResult += '\n\n\n';
            if(!sExistingSummary.equals(''))
               sSummary += '\n\n\n';
            sScreeningResult += '-----------------------------------------------------------------\n' + sNow;
            sSummary += '-----------------------------------------------------------------\n' + sNow;
            List<ScreeningRuleGroup__c> screenHeaderList = [SELECT Id FROM ScreeningRuleGroup__c WHERE Type__c=:sAppType LIMIT 1];
            if(screenHeaderList != null && screenHeaderList.size() > 0)
            {
               List<ScreeningRule__c> srList = [SELECT Name, Validator__c, PriorityOrder__c, (SELECT Name, PropertyType__c FROM RuleProperties__r)
                  FROM ScreeningRule__c WHERE ScreeningRuleGroupId__c=:screenHeaderList[0].Id ORDER BY PriorityOrder__c];
               Map<String, Object> ruleProps = SetRulePropertities(screenHeaderList[0].Id);
               Logger.dbg('ruleProps ' + ruleProps);
               if(ruleProps == null)
               {
                  error = Label.NoInputErr;
                  return result;
               }
               String sValidatorCls, sPT, sName, sTemp;
               String sNS;
               List<ApexClass> acList;
               Type t;
               if(srList == null || srList.size() == 0)
               {
                  error = Label.NoScreeningRulesDefined;
                  return result;
               }
               for(ScreeningRule__c sr : srList)
               {
                  sValidatorCls = (String)sr.Validator__c;
                  if(sValidatorCls != null && (!sValidatorCls.equals('')))
                  {
                     acList = [SELECT Name, NameSpacePrefix FROM ApexClass WHERE Name=:sValidatorCls LIMIT 1];
                  //Logger.dbg('acList[0] ' + acList[0]);
                  if(acList != null && acList.size() > 0)
                     sNS = acList[0].NameSpacePrefix;
                  if(sNS == null)
                     sNS = '';
                  t = Type.forName(sNS, sValidatorCls);
                  Logger.dbg('sNS ' + sNS);
                  Logger.dbg('t ' + t);
                  if(t != null)
                  {
                     InterfaceRuleValidator rv = (InterfaceRuleValidator)t.newInstance();
                     if(rv != null)
                     {
                        for(RuleProperty__c rp : sr.RuleProperties__r)
                        {
                           sPT = (String)rp.PropertyType__c;
                           sName = (String)rp.Name;
                           if(sPT != null && sName != null && (!sPT.equals('')))
                           {
                           if(ruleProps.containsKey(sValidatorCls+'.'+sName))
                              rv.set(sName, ruleProps.get(sValidatorCls+'.'+sName));
                        }
                     }
                     Object rslt = rv.Validate();
                     sScreeningResult += '\n\n' + Label.RuleName + ' --- ' + sr.Name + '\n';
                     sScreeningResult += Label.Input + ' --- \n';
                     for(RuleProperty__c rp : sr.RuleProperties__r)
                     {
                        sPT = (String)rp.PropertyType__c;
                        sName = (String)rp.Name;
                        if(sPT != null && sName != null && (!sPT.equals('')))
                        {
                           sScreeningResult += sName + ': ' + rv.get(sName);
                           sScreeningResult += '\n';
                        }
                     }
                     sTemp = rv.GetError();
                     if(sTemp != null && (!sTemp.equals('OK')))
                     {
                        sScreeningResult += 'Error --- ' + sTemp;
                        sSummary += '\n\n' + Label.RuleName + ' --- ' + sr.Name + '\n';
                     sSummary += 'Error --- ' + sTemp;
                     error = Label.FailRule;
                     errorSum = 'NOTOK';
                  }
                  else
                        sScreeningResult += 'Result --- ' + rslt;
                  Logger.dbg((String)sr.Name + ' ' + rslt);
                  result.addAll((List<Boolean>)rslt);
               }
               else
               {
                  sScreeningResult += '\n\n' + Label.RuleName + ' --- ' + sr.Name + '\n' + Label.InvalidRuleValidator;
                  sSummary  += '\n\n' + Label.RuleName + ' --- ' + sr.Name + '\n';
                  sSummary  += 'Error --- ' + Label.InvalidRuleValidator;
                  error = Label.RuleName + ' --- ' + sr.Name + ': ' + Label.InvalidRuleValidator;
               }
               }
               else
               {
                  sScreeningResult += '\n\nRule Name --- ' + sr.Name + '\n' + Label.InvalidRuleValidator;
                  sSummary += '\n\nRule Name --- ' + sr.Name + '\n';
                  sSummary  += 'Error --- ' + Label.InvalidRuleValidator;
                  error = Label.RuleName + ' --- ' + sr.Name + ': ' + Label.InvalidRuleValidator;
               }
            }
            else
            {
               sScreeningResult += '\n\nRule Name --- ' + sr.Name + '\n' + Label.InvalidRuleValidator;
               sSummary += '\n\nRule Name --- ' + sr.Name + '\n';
               sSummary  += 'Error --- ' + Label.InvalidRuleValidator;
               error = Label.RuleName + ' --- ' + sr.Name + ': ' + Label.InvalidRuleValidator;
            }
         }
         if (errorSum.equals('OK'))
            sSummary += '\n\n' + 'Result --- ' + Label.ScreeningPass;
            appList[0].ScreeningResult__c = sExistingScreeningResult + sScreeningResult;
            appList[0].Summary__c = sExistingSummary + sSummary;
            upsert appList;
         }
         else
         {
            error = Label.NoScreeningRuleGroupDefined;
            return result;
         }
      }
      else
      {
               error = Label.NoApplicationContentOrTypeErr;
               return result;
            }
         }
      }catch(System.Exception e)
      {
         Logger.dbg(e);
         error = e.getMessage();
         return result;
      }
      return result;
   }
   global virtual Map<String, Object> SetRulePropertities(String sScreenRuleGroupId)
   {
      return (new Map<String, Object>());
   }
}
```