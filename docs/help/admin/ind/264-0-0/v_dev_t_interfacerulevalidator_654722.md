---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8443ba6832fb18275cd46042756afe8e51586870a48b1876908015d10547da86
title: InterfaceRuleValidator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_interfacerulevalidator_654722.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_interfacerulevalidator_654722.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9aae2a0a7e6a05dfc6f834da8c2d6711dd9b2052baaf9a19d42c1c0372493776
description: Validate rules in Vlocity Government.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# InterfaceRuleValidator

Validate rules in Vlocity Government.

**Type**

Loosely typed

**Triggered When**

Clicking the **Validate** button in the Application object triggers the InterfaceRuleValidator interface.

**Called In**

ApplicationScreeningBaseImpl calls the InterfaceRuleValidator interface.

**Signature**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d313869e77">
            <p style="margin-bottom:0;">Access</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d313869e83">
            <p style="margin-bottom:0;">Signature</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d313869e77 ">
            <p style="margin-bottom:0;">global</p>
          </td>

          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d313869e83 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">Object Validate();</code></pre>
          </td>

        </tr>
      </tbody>
    </table>

**Default Implementation**

None

**Other Implementations**

AddressValidatorImplAddressValidatorImpl

**Input Parameters**

object

Required

Type: sObject

Any sObject

**Sample Implementation**

```
private List<SmartAddress> listOfAddresses;
private String error = 'OK';
global void set(String name, Object input)
{
   if(name != null)
   {
      if(name.equals('listOfAddresses'))
         listOfAddresses = (List<SmartAddress>)input;
   }
}
global Object get(String name)
{
   if(name != null)
   {
      if(name.equals('listOfAddresses'))
         return listOfAddresses;
      return null;
   }
   return null;
}
global String GetError()
{
   return error;
}
public void setTest(Boolean bTest, String ePoint)
{
   isTest = bTest;
   endPoint = ePoint;
}
global Object Validate()
{
   Logger.dbg('listOfAddresses ' + listOfAddresses);
   List<Boolean> resultList = new List<Boolean>();
   if(listOfAddresses == null || listOfAddresses.size() == 0)
   {
      error = Label.NoInputErr;
      return resultList;
   }
   for(Integer i=0; i<listOfAddresses.size(); i++)
      {
      resultList.add(false);
      countyNameList.add('invalid');
      }
   String sqEndPoint;
   if(!isTest)
   {
      try
      {
         SecurityChecker.canQuery(RemoteUrlTemplate__c.SObjectType, new List<String>{'URL__c', 'Parameters__c'});
         SecurityChecker.canQuery(CalloutCredentials__c.SObjectType, new List<String>{'authid__c', 'authtoken__c'});
      }catch(System.Exception e)
      {
         Logger.dbg(e);
         error = e.getMessage();
         return resultList;
      }
      try
      {
         RemoteUrlTemplate__c addressValidatorURL = RemoteUrlTemplate__c.getInstance('AddressValidatorURL');
         if(addressValidatorURL == null)
         {
            error = Label.NoAddressURLSettingErr;
            return resultList;
         }
         CalloutCredentials__c calloutCredential = CalloutCredentials__c.getInstance('smartystreets');
         if(calloutCredential == null)
         {
            error = Label.NoAddressCalloutCredentialErr;
            return resultList;
         }
         sqEndPoint = (String)addressValidatorURL.URL__c;
         if(sqEndPoint == null || sqEndPoint.equals(''))
         {
            error = Label.NoAddressURLSettingErr;
            return resultList;
         }
         String sAuthId = (String)calloutCredential.authid__c;
         String sAuthToken = (String)calloutCredential.authtoken__c;
         if(sAuthId == null || sAuthId.equals('') || sAuthToken == null || sAuthToken.equals(''))
         {
            error = Label.NoAddressCalloutCredentialErr;
            return resultList;
         }
         sqEndPoint += '?auth-id=' + sAuthId + '&auth-token=' + sAuthToken;
      }catch(System.Exception e)
      {
         Logger.dbg(e);
         error = e.getMessage();
         return resultList;
      }
   }
   else
      sqEndPoint = endPoint;
   HttpRequest req = new HttpRequest();
   HttpResponse res = new HttpResponse();
   Http http = new Http();
   req.setMethod('POST'); // Method Type
   Logger.dbg('sqEndPoint ' + sqEndPoint);
   req.setEndpoint(sqEndPoint);
   req.setHeader('Content-Type', 'text/xml'); // Content Type
   req.setHeader('Accept', 'text/xml'); // Content Type
   req.setTimeout(30000); // default 10 seconds, changed to 30 seconds
   String reqBody = '<?xml version="1.0" encoding="UTF-8" ?>';
   reqBody += '<request>';
   Integer j = 0;
   for(Integer i=0; i<listOfAddresses.size(); i++)
   {
      if(listOfAddresses[i].street != null && (!listOfAddresses[i].street.equals('')))
      {
         reqBody += '<address>';
         reqBody += '<street>' + listOfAddresses[i].street + '</street>';
         if(listOfAddresses[i].street2 != null && (!listOfAddresses[i].street2.equals('')))
            reqBody += '<street2>' + listOfAddresses[i].street2 + '</street2>';
         if(listOfAddresses[i].secondary != null && (!listOfAddresses[i].secondary.equals('')))
            reqBody += '<secondary>' + listOfAddresses[i].secondary + '</secondary>';
         if(listOfAddresses[i].city != null && (!listOfAddresses[i].city.equals('')))
            reqBody += '<city>' + listOfAddresses[i].city + '</city>';
         if(listOfAddresses[i].state != null && (!listOfAddresses[i].state.equals('')))
            reqBody += '<state>' + listOfAddresses[i].state + '</state>';
         if(listOfAddresses[i].zipcode != null && (!listOfAddresses[i].zipcode.equals('')))
            reqBody += '<zipcode>' + listOfAddresses[i].zipcode + '</zipcode>';
         if(listOfAddresses[i].lastline != null && (!listOfAddresses[i].lastline.equals('')))
            reqBody += '<lastline>' + listOfAddresses[i].lastline + '</lastline>';
         if(listOfAddresses[i].urbanization != null && (!listOfAddresses[i].urbanization.equals('')))
            reqBody += '<urbanization>' + listOfAddresses[i].urbanization + '</urbanization>';
            reqBody += '</address>';
            j++;
         }
      }
      reqBody += '</request>';
      Logger.dbg('reqBody ' + reqBody);
      if(j == 0)
         return resultList;
      req.setBody(reqBody); // Request Parameters
      try
      {
         res = http.send(req);
         if(res == null)
         {
            error = Label.AddressCalloutErr + ' ' + res.getStatusCode();
            return resultList;
         }
         Logger.dbg(res.getStatusCode());
         Logger.dbg('res.getBody() ' + res.getBody());
         if(res.getStatusCode() != 200)
         {
            error = Label.AddressCalloutErr + ' ' + res.getStatusCode();
            return resultList;
         }
         String xml = res.getBody();
         DOM.Document doc = new DOM.Document();
         doc.load(xml);
         // root <candidates>
         DOM.XMLNode root = doc.getRootElement();
         Logger.dbg('root ' + root);
         Integer canIndex;
         String countyName;
         Integer ind = 0;
         if(root != null)
         {
            // second level <candidate>
            // third level <input_index>
            String ns = root.getNamespace();
            for(Dom.XMLNode child : root.getChildElements())
            {
               if(child != null)
               {
                  for(Dom.XMLNode grandChild : child.getChildElements())
                  {
                     if(grandChild != null && grandChild.getName() != null && grandChild.getName().equals('input_index'))
                     {
                        canIndex = Integer.valueof(grandChild.getText());
                        Logger.dbg('canIndex ' + canIndex);
                        resultList[canIndex] = true;
                        Logger.dbg('result for '+ canIndex + ' is ' + resultList[canIndex]);
                        ind = canIndex;
                     }
                     if(grandChild != null && grandChild.getName() != null && grandChild.getName().equals('metadata'))
                     {
                        for(Dom.XMLNode greatgrandChild : grandChild.getChildElements())
                        {
                           if (greatgrandChild != null && greatgrandChild.getName() != null && greatgrandChild.getName().equals('county_name'))
                           {
                              countyName = String.valueof(greatgrandChild.getText());
                              countyNameList[ind] = countyName;
                              break;
                           }
                        }
                        break;
                     }
                  }
               }
            }
         }
      }catch(System.Exception e)
      {
         Logger.dbg('Callout error: '+ e);
         error = e.getMessage();
         return resultList;
      }
      return resultList;
   }
//get the countyName
global List<String> getCountyName()
{
Logger.dbg('In getCountyName County Name ' + countyNameList);
return countyNameList;
}
```